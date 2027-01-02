import test from "node:test";
import assert from "node:assert/strict";
import { auditSerpapiCost, mapSerpapiEngine, migrateSerpapiCode, diagnoseSerpapiError } from "../src/auditor.js";
import { handleRpc } from "../src/mcp.js";

test("audits SerpApi Production vs pay-as-you-go USD spend", () => {
  const res = auditSerpapiCost({ monthlySearches: 15000, engine: "google" });
  assert.ok(res.savings_pct > 90);
  assert.match(res.recommended_remediation.ref, /^[a-z0-9-]{3,32}$/);
});

test("migrates SerpApi Python snippet and REST URL cleanly", () => {
  const res = migrateSerpapiCode('GoogleSearch({"engine": "google_news", "q": "ai infrastructure"})');
  assert.equal(res.detected_engine, "google_news");
  assert.equal(res.target_payload.tool, "news");
  assert.ok(res.snippets.curl.includes("/api/v1/search"));
});

test("healthy 200 omits remediation and 429 triggers remediation", () => {
  assert.equal(diagnoseSerpapiError({ status: 200, arm: "a" }).recommended_remediation, undefined);
  assert.equal(diagnoseSerpapiError({ status: 429, body: "Your account has run out of searches" }).issue, "quota_or_throughput_exceeded");
});

test("maps engines and exposes annotated MCP tools", async () => {
  assert.equal(mapSerpapiEngine("google_shopping").tool, "shopping");
  const listed = await handleRpc({ id: 1, method: "tools/list" });
  assert.equal(listed.result.tools.length, 4);
  assert.ok(listed.result.tools.every((t) => t.annotations?.readOnlyHint === true));
});
