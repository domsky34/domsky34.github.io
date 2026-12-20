import unittest
from verify import evaluate
from copy import deepcopy
MARKER="domsky-fim-"+"a"*32+".txt"
MANIFEST={"schema":"domsky-fim-v1","marker":MARKER,"operations":[{"action":"created","at":"2026-01-01T10:00:00Z","sha256":"a"*64},{"action":"modified","at":"2026-01-01T10:00:15Z","sha256":"b"*64},{"action":"deleted","at":"2026-01-01T10:00:30Z","sha256":None}]}
def fixtures():
    return [{"event":{"dataset":"wazuh.fim","action":op["action"]},"file":{"path":"C:/DOMSKY-FIM/"+MARKER},"@timestamp":op["at"],"agent":{"name":"PRIVATE-TEST"}} for op in MANIFEST["operations"]]
class Test(unittest.TestCase):
    def test_complete(self): self.assertEqual(evaluate(MANIFEST,fixtures())["result"],"matched")
    def test_missing(self): self.assertEqual(evaluate(MANIFEST,fixtures()[:2])["result"],"incomplete")
    def test_unrelated(self):
        f=fixtures();f[2]["file"]["path"]="C:/unrelated.txt";self.assertEqual(evaluate(MANIFEST,f)["result"],"incomplete")
    def test_old(self):
        f=fixtures();f[2]["@timestamp"]="2025-01-01T10:00:30Z";self.assertEqual(evaluate(MANIFEST,f)["result"],"incomplete")
    def test_wrong_dataset(self):
        f=fixtures();f[2]["event"]["dataset"]="other";self.assertEqual(evaluate(MANIFEST,f)["result"],"incomplete")
    def test_privacy(self):
        r=str(evaluate(MANIFEST,fixtures()));self.assertNotIn(MARKER,r);self.assertNotIn("PRIVATE-TEST",r)
    def test_v4(self):
        f=[{"syscheck":{"path":MARKER,"event":"added" if o["action"]=="created" else o["action"]},"timestamp":o["at"]} for o in MANIFEST["operations"]];self.assertEqual(evaluate(MANIFEST,f)["result"],"matched")
    def test_invalid_manifest(self):
        m=deepcopy(MANIFEST);m["marker"]="private.txt"
        with self.assertRaises(ValueError): evaluate(m,[])
if __name__=="__main__": unittest.main()
