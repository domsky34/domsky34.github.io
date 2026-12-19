"""Collect public security feed metadata; preserve last good data per source."""
import datetime as dt
import email.utils
import json
import pathlib
import re
import sys
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

DEST = pathlib.Path(__file__).resolve().parents[1] / "data" / "cti"
KEV = "https://raw.githubusercontent.com/cisagov/kev-data/refs/heads/develop/known_exploited_vulnerabilities.json"
FEEDS = {
    "alerts": "https://www.cert.cyber.gouv.fr/alerte/feed/",
    "advisories": "https://www.cert.cyber.gouv.fr/avis/feed/",
    "threats": "https://www.cert.cyber.gouv.fr/cti/feed/",
}
HOSTS = {"raw.githubusercontent.com", "www.cert.cyber.gouv.fr", "cert.cyber.gouv.fr", "www.cert.ssi.gouv.fr", "cert.ssi.gouv.fr"}
LIMIT = 8 * 1024 * 1024

def valid_url(url, hosts):
    u = urllib.parse.urlsplit(url)
    return u.scheme == "https" and u.hostname in hosts and u.username is None and u.password is None and u.port in (None, 443)

class SafeRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        if not valid_url(newurl, HOSTS):
            raise ValueError("Unexpected redirect")
        return super().redirect_request(req, fp, code, msg, headers, newurl)

def download(url):
    if not valid_url(url, HOSTS):
        raise ValueError("Unexpected source")
    req = urllib.request.Request(url, headers={"User-Agent": "DOMSKY-Public-CTI/1.0", "Accept": "application/json, application/rss+xml, application/xml, text/xml"})
    with urllib.request.build_opener(SafeRedirect()).open(req, timeout=30) as resp:
        data = resp.read(LIMIT+1)
    if len(data) > LIMIT:
        raise ValueError("Source exceeds size limit")
    return data

def iso_date(value):
    try:
        return dt.date.fromisoformat(value).isoformat()
    except (ValueError, TypeError):
        return ""

def normalize_kev(data):
    doc = json.loads(data)
    if not isinstance(doc, dict):
        raise ValueError("Invalid catalogue")
    rows = doc.get("vulnerabilities")
    if not isinstance(rows, list) or not 1 <= len(rows) <= 30000:
        raise ValueError("Invalid catalogue length")
    output = []
    for row in rows:
        if not isinstance(row, dict):
            continue
        cve = row.get("cveID", "")
        if not isinstance(cve, str) or not re.fullmatch(r"CVE-\d{4}-\d{4,}", cve):
            continue
        added = iso_date(row.get("dateAdded"))
        if not added:
            continue
        def field(k):
            v = row.get(k, "")
            return v[:200] if isinstance(v, str) else ""
        output.append({"cve": cve, "vendor": field("vendorProject"), "product": field("product"), "added": added, "due": iso_date(row.get("dueDate")), "ransomware": field("knownRansomwareCampaignUse")})
    if len(output) < len(rows)*0.95:
        raise ValueError("Too many invalid records")
    version = doc.get("dateReleased", "")
    return {"source": "CISA KEV", "sourceDate": str(version)[:80], "items": sorted(output, key=lambda x:(x["added"],x["cve"]), reverse=True)}

def normalize_rss(data, name):
    # Reject DTD/entity declarations before parsing untrusted XML.
    if re.search(br"<!\s*(?:DOCTYPE|ENTITY)", data, re.I) or b"\x00" in data:
        raise ValueError("Unexpected XML encoding or DTD")
    root = ET.fromstring(data)
    rows = []
    for item in root.findall("./channel/item")[:100]:
        title = (item.findtext("title") or "").strip()[:300]
        link = (item.findtext("link") or "").strip()
        date = item.findtext("pubDate") or ""
        if not title or not valid_url(link, HOSTS - {"raw.githubusercontent.com"}):
            continue
        try:
            when = email.utils.parsedate_to_datetime(date)
            if when.tzinfo is None:
                when = when.replace(tzinfo=dt.timezone.utc)
            when = when.astimezone(dt.timezone.utc).isoformat()
        except (ValueError, TypeError, OverflowError):
            continue
        rows.append({"title":title,"url":link,"published":when})
    if not rows:
        raise ValueError("Empty or invalid RSS")
    return {"source": "CERT-FR", "category":name, "items":sorted(rows,key=lambda x:x["published"],reverse=True)}

def save(name, value):
    DEST.mkdir(parents=True, exist_ok=True)
    value["retrievedAt"] = dt.datetime.now(dt.timezone.utc).isoformat()
    path = DEST / (name+".json")
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps(value, ensure_ascii=False, separators=(",",":"))+"\n", encoding="utf-8")
    tmp.replace(path)

def main():
    errors = 0
    sources = [("kev", KEV, normalize_kev)] + [(name,url,lambda raw,n=name: normalize_rss(raw,n)) for name,url in FEEDS.items()]
    for name,url,parse in sources:
        try:
            save(name, parse(download(url)))
            print(name+": updated")
        except Exception as exc:
            errors += 1
            print(name+": update failed ("+type(exc).__name__+"); previous snapshot retained", file=sys.stderr)
    return 1 if errors else 0

if __name__ == "__main__":
    sys.exit(main())
