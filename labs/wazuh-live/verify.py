"""Match a generated benign probe to actual user-exported Wazuh FIM entries.
No network access. Raw input remains local; output is an allowlist of aggregate fields.
"""
import argparse, json, re, sys
from pathlib import Path
from datetime import datetime, timedelta, timezone

ACTIONS = {"created":"created","modified":"modified","deleted":"deleted","added":"created"}
EXPECTED = ("created","modified","deleted")

def parse_time(value):
    if not isinstance(value, str): raise ValueError("Missing timestamp")
    parsed = datetime.fromisoformat(value.replace("Z","+00:00"))
    if parsed.tzinfo is None: raise ValueError("Timestamp must include offset")
    return parsed.astimezone(timezone.utc)

def field(doc,key):
    if key in doc: return doc[key]
    value=doc
    for part in key.split("."):
        if not isinstance(value,dict): return None
        value=value.get(part)
    return value

def read_entries(path):
    raw=Path(path).read_text(encoding="utf-8-sig")
    try:
        data=json.loads(raw)
    except json.JSONDecodeError:
        data=[json.loads(line) for line in raw.splitlines() if line.strip()]
    if isinstance(data,dict):
        if isinstance(data.get("hits"),dict): data=data["hits"]["hits"]
        else: data=[data]
    if not isinstance(data,list) or any(not isinstance(x,dict) for x in data):
        raise ValueError("Expected JSON objects, list, NDJSON or search hits")
    return [x.get("_source",x) for x in data]

def evaluate(manifest, entries):
    marker=manifest.get("marker","")
    if manifest.get("schema")!="domsky-fim-v1" or not re.fullmatch(r"domsky-fim-[a-f0-9]{32}\.txt",marker):
        raise ValueError("Invalid probe manifest")
    ops=manifest["operations"]
    if tuple(x["action"] for x in ops)!=EXPECTED: raise ValueError("Invalid sequence")
    times=[parse_time(x["at"]) for x in ops]
    if times!=sorted(times) or len(set(times))!=3: raise ValueError("Invalid chronology")
    hashes=[op.get("sha256") for op in ops]
    if not all(isinstance(h,str) and re.fullmatch(r"[a-f0-9]{64}",h) for h in hashes[:2]) or hashes[0]==hashes[1] or hashes[2] is not None:
        raise ValueError("Invalid probe hashes")
    findings=[]
    for doc in entries:
        if not isinstance(doc,dict): continue
        v5=field(doc,"event.dataset")=="wazuh.fim"
        v4=field(doc,"syscheck.path") is not None
        if not (v5 or v4): continue
        path=field(doc,"file.path") if v5 else field(doc,"syscheck.path")
        action=ACTIONS.get(field(doc,"event.action") if v5 else field(doc,"syscheck.event"))
        if not isinstance(path,str) or path.replace("\\","/").rsplit("/",1)[-1].lower()!=marker: continue
        if action not in EXPECTED: continue
        try: at=parse_time(doc.get("@timestamp") or doc.get("timestamp"))
        except (ValueError,TypeError): continue
        idx=EXPECTED.index(action)
        # Allow small clock skew and asynchronous indexing, but reject events predating this run.
        if at < times[idx]-timedelta(seconds=5) or at > times[-1]+timedelta(minutes=10): continue
        findings.append((action,at))
    observed={action for action,_ in findings}
    checks=[{"action":action,"observed":action in observed} for action in EXPECTED]
    # Check that a chronologically increasing sequence exists, not just three unrelated labels.
    ordered=False
    last=None
    for action in EXPECTED:
        hits=sorted(t for a,t in findings if a==action and (last is None or t>=last))
        if not hits: break
        last=hits[0]
    else: ordered=True
    return {"schema":"domsky-fim-summary-v1","evidence_origin":"user-supplied export; provenance not independently authenticated","checks":checks,"ordered_sequence":ordered,"result":"matched" if ordered else "incomplete","raw_fields_in_summary":False}

def main():
    p=argparse.ArgumentParser()
    p.add_argument("manifest"); p.add_argument("findings")
    p.add_argument("--out",required=True)
    args=p.parse_args()
    manifest=json.loads(Path(args.manifest).read_text(encoding="utf-8-sig"))
    result=evaluate(manifest,read_entries(args.findings))
    with Path(args.out).open("x",encoding="utf-8") as f: json.dump(result,f,indent=2);f.write("\n")
    print(json.dumps(result,indent=2))
    return 0 if result["result"]=="matched" else 1

if __name__=="__main__":
    try: sys.exit(main())
    except (ValueError,KeyError,OSError,TypeError) as err:
        print("Input invalid or unavailable; no proof produced.",file=sys.stderr);sys.exit(2)
