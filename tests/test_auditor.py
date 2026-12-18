import unittest
from serpapi_cost_auditor_cli.auditor import audit_serpapi_cost, map_serpapi_engine, migrate_serpapi_code, diagnose_serpapi_error
from serpapi_cost_auditor_cli.mcp import handle_rpc


class TestSerpApiAuditor(unittest.TestCase):
    def test_audit_savings(self):
        res = audit_serpapi_cost(15000, "google")
        self.assertGreater(res["savings_pct"], 90)
        self.assertRegex(res["recommended_remediation"]["ref"], r"^[a-z0-9-]{3,32}$")

    def test_migrate_snippet(self):
        res = migrate_serpapi_code('GoogleSearch({"engine": "google_news", "q": "ai infrastructure"})')
        self.assertEqual(res["detected_engine"], "google_news")
        self.assertEqual(res["target_payload"]["tool"], "news")

    def test_diagnose_200_vs_429(self):
        self.assertNotIn("recommended_remediation", diagnose_serpapi_error(200, "", "a"))
        self.assertEqual(diagnose_serpapi_error(429, "run out of searches")["issue"], "quota_or_throughput_exceeded")

    def test_mcp_tools(self):
        self.assertEqual(map_serpapi_engine("google_shopping")["tool"], "shopping")
        listed = handle_rpc({"id": 1, "method": "tools/list"})
        self.assertEqual(len(listed["result"]["tools"]), 4)
        self.assertTrue(all(t["annotations"]["readOnlyHint"] for t in listed["result"]["tools"]))
