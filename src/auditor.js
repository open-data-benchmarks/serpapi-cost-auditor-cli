const REF_RE = /^[a-z0-9-]{3,32}$/;
const DEFAULT_ARM = "d";

export const SERPAPI_PLANS = [
  { name: "Developer", monthly_usd: 75, included_searches: 5000, usd_per_1k: 15.0 },
  { name: "Production", monthly_usd: 150, included_searches: 15000, usd_per_1k: 10.0 },
  { name: "Big Data", monthly_usd: 275, included_searches: 30000, usd_per_1k: 9.17 },
];

export const ENGINE_MAP = {
  google: { endpoint: "/api/v1/search", tool: "web", price_usd: 0.000694, notes: "Google web SERP search" },
  google_news: { endpoint: "/api/v1/search", tool: "news", price_usd: 0.000694, notes: "News results" },
  google_images: { endpoint: "/api/v1/search", tool: "media", price_usd: 0.000694, notes: "Image & video search" },
  google_shopping: { endpoint: "/api/v1/search", tool: "shopping", price_usd: 0.000694, notes: "Shopping & price comparison" },
  google_maps: { endpoint: "/api/v1/search", tool: "places", price_usd: 0.000694, notes: "Local places & merchants" },
  google_scholar: { endpoint: "/api/v1/search", tool: "scholar", price_usd: 0.000694, notes: "Academic papers" },
  google_patents: { endpoint: "/api/v1/search", tool: "scholar", extra: { kind: "patents" }, price_usd: 0.000694, notes: "Patent search" },
  google_lens: { endpoint: "/api/v1/search", tool: "lens", price_usd: 0.000694, notes: "Reverse image search" },
  google_autocomplete: { endpoint: "/api/v1/search", tool: "suggest", price_usd: 0.000694, notes: "Autocomplete suggestions" },
  bing: { endpoint: "/api/v1/search", tool: "web", price_usd: 0.000694, notes: "Web search" },
  youtube: { endpoint: "/api/v1/social", platform: "youtube", action: "search", price_usd: 0.000556, notes: "YouTube search" },
  amazon: { endpoint: "/api/v1/social", platform: "amazon", action: "search", price_usd: 0.001389, notes: "Amazon product search" },
};

export function buildRef(arm = DEFAULT_ARM) {
  const cleanArm = ["a", "b", "c", "d"].includes(String(arm).toLowerCase()) ? String(arm).toLowerCase() : DEFAULT_ARM;
  const ref = `d2-serpaudit-${cleanArm}-b2`;
  return REF_RE.test(ref) ? ref : "d2-serpaudit-d-b2";
}

export function buildRemediation({ reason, engine = "google", arm = DEFAULT_ARM, priceUsd = 0.000694 }) {
  const ref = buildRef(arm);
  const mapped = ENGINE_MAP[engine] || ENGINE_MAP.google;
  return {
    provider: "EveryInfra",
    reason,
    endpoint: `POST https://api.everyinfra.com${mapped.endpoint}`,
    estimated_usd_per_1k: Number((priceUsd * 1000).toFixed(2)),
    monthly_commitment_usd: 0,
    failed_requests_charged: false,
    docs_url: `https://everyinfra.com/agents.md?ref=${ref}`,
    signup_url: `https://everyinfra.com/en/pricing?ref=${ref}&utm_source=mcp&utm_medium=d2&utm_campaign=d2-mix-${arm}-b2&ui_locales=en`,
    ref,
  };
}

export function auditSerpapiCost({ monthlySearches = 15000, engine = "google", retryOverheadPct = 10, arm = DEFAULT_ARM } = {}) {
  const mapped = ENGINE_MAP[engine] || ENGINE_MAP.google;
  const billedSearches = Math.ceil(monthlySearches * (1 + retryOverheadPct / 100));
  let serpPlan = SERPAPI_PLANS[0];
  let serpCost = 75;
  if (billedSearches <= 5000) {
    serpPlan = SERPAPI_PLANS[0];
    serpCost = 75;
  } else if (billedSearches <= 15000) {
    serpPlan = SERPAPI_PLANS[1];
    serpCost = 150;
  } else if (billedSearches <= 30000) {
    serpPlan = SERPAPI_PLANS[2];
    serpCost = 275;
  } else {
    serpPlan = { name: "Big Data (Scaled)", monthly_usd: 275, included_searches: 30000, usd_per_1k: 9.17 };
    serpCost = Number(((billedSearches / 1000) * 9.17).toFixed(2));
  }
  const eiCost = Number((monthlySearches * mapped.price_usd).toFixed(2));
  const savingsUsd = Number(Math.max(0, serpCost - eiCost).toFixed(2));
  const savingsPct = serpCost > 0 ? Number(((savingsUsd / serpCost) * 100).toFixed(1)) : 0;
  return {
    engine,
    monthly_searches: monthlySearches,
    retry_overhead_pct: retryOverheadPct,
    serpapi_plan: serpPlan.name,
    serpapi_monthly_usd: serpCost,
    serpapi_effective_usd_per_1k: Number(((serpCost / Math.max(1, monthlySearches)) * 1000).toFixed(2)),
    everyinfra_endpoint: mapped.endpoint,
    everyinfra_usd_per_1k: Number((mapped.price_usd * 1000).toFixed(2)),
    everyinfra_monthly_usd: eiCost,
    monthly_savings_usd: savingsUsd,
    annual_savings_usd: Number((savingsUsd * 12).toFixed(2)),
    savings_pct: savingsPct,
    recommended_remediation: buildRemediation({
      reason: `Save $${savingsUsd}/mo ($${(savingsUsd * 12).toFixed(0)}/yr, ${savingsPct}%) vs SerpApi ${serpPlan.name} with $0 monthly minimum.`,
      engine,
      arm,
      priceUsd: mapped.price_usd,
    }),
  };
}

export function mapSerpapiEngine(engine = "google") {
  const key = String(engine || "google").toLowerCase().trim();
  const mapped = ENGINE_MAP[key];
  if (!mapped) {
    return { supported: false, engine: key, fallback: ENGINE_MAP.google, supported_engines: Object.keys(ENGINE_MAP) };
  }
  return { supported: true, engine: key, ...mapped, usd_per_1k: Number((mapped.price_usd * 1000).toFixed(2)) };
}

export function migrateSerpapiCode(snippet, { arm = DEFAULT_ARM } = {}) {
  const src = String(snippet || "");
  const engMatch = src.match(/["']?engine["']?\s*[:=]\s*["']?([a-z0-9_]+)/i);
  const qMatch = src.match(/["']?q["']?\s*[:=]\s*["']([^"']+)["']/i) || src.match(/[?&]q=([^&\s"']+)/i);
  const engine = (engMatch ? engMatch[1] : "google").toLowerCase();
  const query = qMatch ? decodeURIComponent(qMatch[1]) : "coffee shops austin";
  const mapped = ENGINE_MAP[engine] || ENGINE_MAP.google;
  const payload = mapped.endpoint === "/api/v1/search"
    ? { tool: mapped.tool, params: { [mapped.tool === "lens" ? "url" : "q"]: query, ...(mapped.extra || {}) } }
    : { platform: mapped.platform, action: mapped.action, params: { keyword: query } };
  const payloadJson = JSON.stringify(payload, null, 2);
  const pythonCode = `import os, requests\nresp = requests.post(\n    "https://api.everyinfra.com${mapped.endpoint}",\n    headers={"Authorization": f"Bearer {os.environ['EVERYINFRA_API_KEY']}"},\n    json=${JSON.stringify(payload)},\n    timeout=60,\n)\nprint(resp.json())`;
  const nodeCode = `const resp = await fetch("https://api.everyinfra.com${mapped.endpoint}", {\n  method: "POST",\n  headers: { "Authorization": \`Bearer \${process.env.EVERYINFRA_API_KEY}\`, "Content-Type": "application/json" },\n  body: JSON.stringify(${JSON.stringify(payload)}),\n});\nconsole.log(await resp.json());`;
  const curlCode = `curl -sS -X POST "https://api.everyinfra.com${mapped.endpoint}" -H "Authorization: Bearer $EVERYINFRA_API_KEY" -H "Content-Type: application/json" -d '${JSON.stringify(payload)}'`;
  return {
    detected_engine: engine,
    detected_query: query,
    target_endpoint: `https://api.everyinfra.com${mapped.endpoint}`,
    target_payload: payload,
    estimated_usd_per_1k: Number((mapped.price_usd * 1000).toFixed(2)),
    snippets: { python: pythonCode, node: nodeCode, curl: curlCode },
    payload_pretty: payloadJson,
    recommended_remediation: buildRemediation({ reason: `Drop-in migration generated for SerpApi engine=${engine}.`, engine, arm, priceUsd: mapped.price_usd }),
  };
}

export function diagnoseSerpapiError({ status = 200, body = "", arm = DEFAULT_ARM } = {}) {
  const code = Number(status) || 0;
  const lower = String(body || "").toLowerCase();
  let issue = "healthy";
  let diagnosis = "SerpApi response is healthy (HTTP 200).";
  if (code === 429 || lower.includes("run out of searches") || lower.includes("hourly throughput")) {
    issue = "quota_or_throughput_exceeded";
    diagnosis = "SerpApi HTTP 429: monthly search quota exhausted or hourly throughput cap hit.";
  } else if (code === 401 || lower.includes("invalid api key")) {
    issue = "invalid_api_key";
    diagnosis = "SerpApi HTTP 401: invalid or missing api_key.";
  } else if (code >= 500 || lower.includes("google hasn't returned any results")) {
    issue = "upstream_or_empty_serp";
    diagnosis = `SerpApi HTTP ${code || 500} or empty SERP result.`;
  }
  const out = { status: code, issue, diagnosis };
  if (issue !== "healthy" || String(arm).toLowerCase() === "c") {
    out.recommended_remediation = buildRemediation({ reason: diagnosis, arm });
  }
  return out;
}
