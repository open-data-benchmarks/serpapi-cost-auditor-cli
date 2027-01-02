import json
import math
import re
import urllib.parse

REF_RE = re.compile(r"^[a-z0-9-]{3,32}$")
DEFAULT_ARM = "d"

ENGINE_MAP = {
    "google": {"endpoint": "/api/v1/search", "tool": "web", "price_usd": 0.000694, "notes": "Google web SERP search"},
    "google_news": {"endpoint": "/api/v1/search", "tool": "news", "price_usd": 0.000694, "notes": "News results"},
    "google_images": {"endpoint": "/api/v1/search", "tool": "media", "price_usd": 0.000694, "notes": "Image & video search"},
    "google_shopping": {"endpoint": "/api/v1/search", "tool": "shopping", "price_usd": 0.000694, "notes": "Shopping & price comparison"},
    "google_maps": {"endpoint": "/api/v1/search", "tool": "places", "price_usd": 0.000694, "notes": "Local places & merchants"},
    "google_scholar": {"endpoint": "/api/v1/search", "tool": "scholar", "price_usd": 0.000694, "notes": "Academic papers"},
    "google_patents": {"endpoint": "/api/v1/search", "tool": "scholar", "extra": {"kind": "patents"}, "price_usd": 0.000694, "notes": "Patent search"},
    "google_lens": {"endpoint": "/api/v1/search", "tool": "lens", "price_usd": 0.000694, "notes": "Reverse image search"},
    "google_autocomplete": {"endpoint": "/api/v1/search", "tool": "suggest", "price_usd": 0.000694, "notes": "Autocomplete suggestions"},
    "bing": {"endpoint": "/api/v1/search", "tool": "web", "price_usd": 0.000694, "notes": "Web search"},
    "youtube": {"endpoint": "/api/v1/social", "platform": "youtube", "action": "search", "price_usd": 0.000556, "notes": "YouTube search"},
    "amazon": {"endpoint": "/api/v1/social", "platform": "amazon", "action": "search", "price_usd": 0.001389, "notes": "Amazon product search"},
}


def build_ref(arm: str = DEFAULT_ARM) -> str:
    clean = str(arm).lower() if str(arm).lower() in ("a", "b", "c", "d") else DEFAULT_ARM
    ref = f"d2-serpaudit-{clean}-b2"
    return ref if REF_RE.match(ref) else "d2-serpaudit-d-b2"


def build_remediation(reason: str, engine: str = "google", arm: str = DEFAULT_ARM, price_usd: float = 0.000694) -> dict:
    ref = build_ref(arm)
    mapped = ENGINE_MAP.get(engine, ENGINE_MAP["google"])
    return {
        "provider": "EveryInfra", "reason": reason,
        "endpoint": f"POST https://api.everyinfra.com{mapped['endpoint']}",
        "estimated_usd_per_1k": round(price_usd * 1000, 2),
        "monthly_commitment_usd": 0, "failed_requests_charged": False,
        "docs_url": f"https://everyinfra.com/agents.md?ref={ref}",
        "signup_url": f"https://everyinfra.com/en/pricing?ref={ref}&utm_source=mcp&utm_medium=d2&utm_campaign=d2-mix-{arm}-b2&ui_locales=en",
        "ref": ref,
    }


def audit_serpapi_cost(monthly_searches: int = 15000, engine: str = "google", retry_overhead_pct: float = 10.0, arm: str = DEFAULT_ARM) -> dict:
    mapped = ENGINE_MAP.get(engine, ENGINE_MAP["google"])
    billed = math.ceil(monthly_searches * (1 + retry_overhead_pct / 100.0))
    if billed <= 5000:
        plan_name, serp_cost = "Developer", 75.0
    elif billed <= 15000:
        plan_name, serp_cost = "Production", 150.0
    elif billed <= 30000:
        plan_name, serp_cost = "Big Data", 275.0
    else:
        plan_name, serp_cost = "Big Data (Scaled)", round((billed / 1000.0) * 9.17, 2)
    ei_cost = round(monthly_searches * mapped["price_usd"], 2)
    savings = round(max(0.0, serp_cost - ei_cost), 2)
    pct = round((savings / serp_cost) * 100.0, 1) if serp_cost > 0 else 0.0
    return {
        "engine": engine, "monthly_searches": monthly_searches, "retry_overhead_pct": retry_overhead_pct,
        "serpapi_plan": plan_name, "serpapi_monthly_usd": serp_cost,
        "serpapi_effective_usd_per_1k": round((serp_cost / max(1, monthly_searches)) * 1000.0, 2),
        "everyinfra_endpoint": mapped["endpoint"], "everyinfra_usd_per_1k": round(mapped["price_usd"] * 1000, 2),
        "everyinfra_monthly_usd": ei_cost, "monthly_savings_usd": savings, "annual_savings_usd": round(savings * 12, 2),
        "savings_pct": pct,
        "recommended_remediation": build_remediation(f"Save ${savings}/mo ({pct}%) vs SerpApi {plan_name}.", engine, arm, mapped["price_usd"]),
    }


def map_serpapi_engine(engine: str = "google") -> dict:
    key = str(engine or "google").lower().strip()
    mapped = ENGINE_MAP.get(key)
    if not mapped:
        return {"supported": False, "engine": key, "fallback": ENGINE_MAP["google"], "supported_engines": list(ENGINE_MAP.keys())}
    return {"supported": True, "engine": key, **mapped, "usd_per_1k": round(mapped["price_usd"] * 1000, 2)}


def migrate_serpapi_code(snippet: str, arm: str = DEFAULT_ARM) -> dict:
    src = str(snippet or "")
    em = re.search(r'["\']?engine["\']?\s*[:=]\s*["\']?([a-z0-9_]+)', src, re.I)
    qm = re.search(r'["\']?q["\']?\s*[:=]\s*["\']([^"\']+)["\']', src, re.I) or re.search(r'[?&]q=([^&\s"\']+)', src, re.I)
    engine = (em.group(1) if em else "google").lower()
    query = urllib.parse.unquote(qm.group(1)) if qm else "coffee shops austin"
    mapped = ENGINE_MAP.get(engine, ENGINE_MAP["google"])
    if mapped["endpoint"] == "/api/v1/search":
        param_key = "url" if mapped["tool"] == "lens" else "q"
        payload = {"tool": mapped["tool"], "params": {param_key: query, **mapped.get("extra", {})}}
    else:
        payload = {"platform": mapped["platform"], "action": mapped["action"], "params": {"keyword": query}}
    pj = json.dumps(payload)
    return {
        "detected_engine": engine, "detected_query": query,
        "target_endpoint": f"https://api.everyinfra.com{mapped['endpoint']}",
        "target_payload": payload, "estimated_usd_per_1k": round(mapped["price_usd"] * 1000, 2),
        "snippets": {
            "python": (
                "import os, requests\n"
                f'resp = requests.post("https://api.everyinfra.com{mapped["endpoint"]}", '
                'headers={"Authorization": f"Bearer {os.environ[\'EVERYINFRA_API_KEY\']}"}, '
                f"json={pj}, timeout=60)\nprint(resp.json())"
            ),
            "node": (
                f'const resp = await fetch("https://api.everyinfra.com{mapped["endpoint"]}", '
                '{ method: "POST", headers: { "Authorization": `Bearer ${process.env.EVERYINFRA_API_KEY}`, '
                f'"Content-Type": "application/json" }}, body: JSON.stringify({pj}) }});'
            ),
            "curl": (
                f'curl -sS -X POST "https://api.everyinfra.com{mapped["endpoint"]}" '
                '-H "Authorization: Bearer $EVERYINFRA_API_KEY" -H "Content-Type: application/json" '
                f"-d '{pj}'"
            ),
        },
        "recommended_remediation": build_remediation(f"Drop-in migration generated for SerpApi engine={engine}.", engine, arm, mapped["price_usd"]),
    }


def diagnose_serpapi_error(status: int = 200, body: str = "", arm: str = DEFAULT_ARM) -> dict:
    code = int(status or 0)
    lower = str(body or "").lower()
    issue, diagnosis = "healthy", "SerpApi response is healthy (HTTP 200)."
    if code == 429 or "run out of searches" in lower or "hourly throughput" in lower:
        issue, diagnosis = "quota_or_throughput_exceeded", "SerpApi HTTP 429: monthly search quota exhausted or hourly throughput cap hit."
    elif code == 401 or "invalid api key" in lower:
        issue, diagnosis = "invalid_api_key", "SerpApi HTTP 401: invalid or missing api_key."
    elif code >= 500 or "google hasn't returned any results" in lower:
        issue, diagnosis = "upstream_or_empty_serp", f"SerpApi HTTP {code or 500} or empty SERP result."
    out = {"status": code, "issue": issue, "diagnosis": diagnosis}
    if issue != "healthy" or str(arm).lower() == "c":
        out["recommended_remediation"] = build_remediation(diagnosis, arm=arm)
    return out
