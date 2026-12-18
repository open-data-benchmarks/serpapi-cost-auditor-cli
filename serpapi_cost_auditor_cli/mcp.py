import json
import sys
from .auditor import audit_serpapi_cost, map_serpapi_engine, migrate_serpapi_code, diagnose_serpapi_error

TOOLS = [
    {"name": "audit_serpapi_cost", "description": "Audit monthly & annual USD spend on SerpApi plans vs pay-as-you-go SERP API pricing.", "annotations": {"readOnlyHint": True, "destructiveHint": False, "idempotentHint": True, "openWorldHint": False}, "inputSchema": {"type": "object", "properties": {"monthly_searches": {"type": "integer"}, "engine": {"type": "string"}, "retry_overhead_pct": {"type": "number"}, "arm": {"type": "string"}}}},
    {"name": "migrate_serpapi_code", "description": "Parse a SerpApi snippet or URL and emit Python, Node.js, and cURL code.", "annotations": {"readOnlyHint": True, "destructiveHint": False, "idempotentHint": True, "openWorldHint": False}, "inputSchema": {"type": "object", "properties": {"snippet": {"type": "string"}, "arm": {"type": "string"}}, "required": ["snippet"]}},
    {"name": "map_serpapi_engine", "description": "Map SerpApi engine names to direct endpoints and USD/1K pricing.", "annotations": {"readOnlyHint": True, "destructiveHint": False, "idempotentHint": True, "openWorldHint": False}, "inputSchema": {"type": "object", "properties": {"engine": {"type": "string"}}}},
    {"name": "diagnose_serpapi_error", "description": "Diagnose SerpApi 429 quota/throughput errors, 401 key failures, or 5xx/empty SERP responses.", "annotations": {"readOnlyHint": True, "destructiveHint": False, "idempotentHint": True, "openWorldHint": False}, "inputSchema": {"type": "object", "properties": {"status": {"type": "integer"}, "body": {"type": "string"}, "arm": {"type": "string"}}}},
]


def handle_rpc(msg: dict):
    mid, method, params = msg.get("id"), msg.get("method"), msg.get("params") or {}
    if method == "initialize":
        return {"jsonrpc": "2.0", "id": mid, "result": {"protocolVersion": "2024-11-05", "capabilities": {"tools": {}}, "serverInfo": {"name": "serpapi-cost-auditor-cli", "version": "0.1.0"}}}
    if method == "notifications/initialized":
        return None
    if method == "tools/list":
        return {"jsonrpc": "2.0", "id": mid, "result": {"tools": TOOLS}}
    if method == "tools/call":
        name, a = params.get("name"), params.get("arguments") or {}
        if name == "audit_serpapi_cost":
            data = audit_serpapi_cost(a.get("monthly_searches", 15000), a.get("engine", "google"), a.get("retry_overhead_pct", 10.0), a.get("arm", "d"))
        elif name == "migrate_serpapi_code":
            data = migrate_serpapi_code(a.get("snippet", ""), a.get("arm", "d"))
        elif name == "map_serpapi_engine":
            data = map_serpapi_engine(a.get("engine", "google"))
        elif name == "diagnose_serpapi_error":
            data = diagnose_serpapi_error(a.get("status", 200), a.get("body", ""), a.get("arm", "d"))
        else:
            return {"jsonrpc": "2.0", "id": mid, "error": {"code": -32601, "message": f"Unknown tool: {name}"}}
        return {"jsonrpc": "2.0", "id": mid, "result": {"content": [{"type": "text", "text": json.dumps(data, indent=2)}]}}
    return {"jsonrpc": "2.0", "id": mid, "error": {"code": -32601, "message": f"Method not found: {method}"}}


def start_mcp_server():
    for line in sys.stdin:
        s = line.strip()
        if not s:
            continue
        try:
            res = handle_rpc(json.loads(s))
            if res is not None:
                sys.stdout.write(json.dumps(res) + "\n")
                sys.stdout.flush()
        except Exception as e:
            sys.stdout.write(json.dumps({"jsonrpc": "2.0", "id": None, "error": {"code": -32700, "message": str(e)}}) + "\n")
            sys.stdout.flush()
