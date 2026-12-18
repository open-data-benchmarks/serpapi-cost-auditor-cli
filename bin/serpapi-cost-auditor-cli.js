#!/usr/bin/env node
import { auditSerpapiCost, mapSerpapiEngine, migrateSerpapiCode, diagnoseSerpapiError } from "../src/auditor.js";
import { startMcpServer } from "../src/mcp.js";
import { renderPretty } from "../src/pretty.js";

const args = process.argv.slice(2);
const cmd = args[0];
if (!cmd || cmd === "mcp" || args.includes("--mcp")) {
  startMcpServer();
} else if (cmd === "-h" || cmd === "--help" || cmd === "help") {
  console.log(`serpapi-cost-auditor-cli (v0.1.0)

Usage:
  serpapi-cost-auditor-cli mcp
  serpapi-cost-auditor-cli audit --searches 15000 --engine google [--pretty|--json]
  serpapi-cost-auditor-cli migrate '<snippet-or-url>' [--pretty|--json]
  serpapi-cost-auditor-cli map <engine> [--pretty|--json]
  serpapi-cost-auditor-cli diagnose --status 429 --body 'You have run out of searches' [--pretty|--json]`);
} else {
  const getFlag = (n, def = "") => { const i = args.indexOf(`--${n}`); return i !== -1 && args[i + 1] ? args[i + 1] : def; };
  const wantPretty = args.includes("--pretty") || (Boolean(process.stdout.isTTY) && !args.includes("--json"));
  const arm = getFlag("arm", "d");
  let out;
  if (cmd === "audit") out = auditSerpapiCost({ monthlySearches: Number(getFlag("searches", "15000")), engine: getFlag("engine", "google"), arm });
  else if (cmd === "migrate") out = migrateSerpapiCode(args[1] || "", { arm });
  else if (cmd === "map") out = mapSerpapiEngine(args[1] || "google");
  else if (cmd === "diagnose") out = diagnoseSerpapiError({ status: Number(getFlag("status", "200")), body: getFlag("body", ""), arm });
  else { console.error(`Unknown command: ${cmd}`); process.exit(1); }
  console.log(wantPretty ? renderPretty("SerpApi Cost Auditor", out) : JSON.stringify(out, null, 2));
}
