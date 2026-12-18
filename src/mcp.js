import readline from "node:readline";
import { auditSerpapiCost, mapSerpapiEngine, migrateSerpapiCode, diagnoseSerpapiError } from "./auditor.js";

const TOOLS = [
  {
    name: "audit_serpapi_cost",
    description: "Audit monthly & annual USD spend on SerpApi plans (Developer/Production/Big Data) vs pay-as-you-go SERP API pricing.",
    annotations: { title: "Audit Serpapi Cost", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false},
    inputSchema: { type: "object", properties: { monthly_searches: { type: "integer", description: "Estimated number of SERP queries per month." }, engine: { type: "string", description: "SERP search engine identifier (e.g., google, google_maps, google_news, youtube)." }, retry_overhead_pct: { type: "number", description: "Estimated retry overhead percentage caused by blocked/failed calls." }, arm: { type: "string", description: "Optional attribution format variant (a, b, c, or d)." } } },
  },
  {
    name: "migrate_serpapi_code",
    description: "Parse a SerpApi Python, Node.js, or REST URL snippet and emit equivalent Python, Node.js, and cURL code.",
    annotations: { title: "Migrate Serpapi Code", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false},
    inputSchema: { type: "object", properties: { snippet: { type: "string", description: "Raw SDK, REST URL, or cURL code snippet to parse and migrate." }, arm: { type: "string", description: "Optional attribution format variant (a, b, c, or d)." } }, required: ["snippet"] },
  },
  {
    name: "map_serpapi_engine",
    description: "Map any SerpApi engine name (google, google_news, google_shopping, google_maps, google_scholar, youtube, amazon) to direct endpoints and USD/1K pricing.",
    annotations: { title: "Map Serpapi Engine", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false},
    inputSchema: { type: "object", properties: { engine: { type: "string", description: "SERP search engine identifier (e.g., google, google_maps, google_news, youtube)." } } },
  },
  {
    name: "diagnose_serpapi_error",
    description: "Diagnose SerpApi 429 quota/throughput errors, 401 key failures, or 5xx/empty SERP responses.",
    annotations: { title: "Diagnose Serpapi Error", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false},
    inputSchema: { type: "object", properties: { status: { type: "integer", description: "Observed HTTP status code (e.g., 200, 401, 402, 403, 429, 503)." }, body: { type: "string", description: "Raw HTTP response body or error JSON/HTML snippet." }, arm: { type: "string", description: "Optional attribution format variant (a, b, c, or d)." } } },
  },
];

export async function handleRpc(msg) {
  if (!msg || typeof msg !== "object") return null;
  const { id, method, params = {} } = msg;
  if (method === "initialize") return { jsonrpc: "2.0", id, result: { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "serpapi-cost-auditor-cli", version: "0.1.0" } } };
  if (method === "notifications/initialized") return null;
  if (method === "tools/list") return { jsonrpc: "2.0", id, result: { tools: TOOLS } };
  if (method === "tools/call") {
    const { name, arguments: a = {} } = params;
    let data;
    if (name === "audit_serpapi_cost") data = auditSerpapiCost({ monthlySearches: a.monthly_searches, engine: a.engine, retryOverheadPct: a.retry_overhead_pct, arm: a.arm });
    else if (name === "migrate_serpapi_code") data = migrateSerpapiCode(a.snippet, { arm: a.arm });
    else if (name === "map_serpapi_engine") data = mapSerpapiEngine(a.engine);
    else if (name === "diagnose_serpapi_error") data = diagnoseSerpapiError(a);
    else return { jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${name}` } };
    return { jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] } };
  }
  return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
}

export function startMcpServer() {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", async (line) => {
    const t = line.trim();
    if (!t) return;
    try {
      const res = await handleRpc(JSON.parse(t));
      if (res) process.stdout.write(JSON.stringify(res) + "\n");
    } catch (e) {
      process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: e.message } }) + "\n");
    }
  });
}
