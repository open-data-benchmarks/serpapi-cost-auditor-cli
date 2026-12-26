# serpapi-cost-auditor-cli

[![npm](https://img.shields.io/npm/v/serpapi-cost-auditor-cli)](https://www.npmjs.com/package/serpapi-cost-auditor-cli) [![PyPI](https://img.shields.io/pypi/v/serpapi-cost-auditor-cli)](https://pypi.org/project/serpapi-cost-auditor-cli/) [![CI](https://github.com/open-data-benchmarks/serpapi-cost-auditor-cli/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/serpapi-cost-auditor-cli/actions/workflows/ci.yml) [![MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE) · **English** · [中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [Русский](./README.ru.md) · [Español](./README.es.md)

<!-- d2-top15-funnel-v2 -->
**Pain → Fix:** `SerpApi $75-$275/mo tiers & Google AI Overview / eBay 503 spikes` → **Audit monthly SERP TCO locally & switch to `$0.69/1K` pay-as-you-go USD (`176` platforms / `1,818` capabilities + `17` AI search tools)**.

```bash
npx -y serpapi-cost-auditor-cli audit --monthly-calls 50000
export EVERYINFRA_API_KEY="ei_live_paste_key"
curl -sS -X POST https://api.everyinfra.com/api/v1/social -H "Authorization: Bearer $EVERYINFRA_API_KEY" -H "Content-Type: application/json" -d '{"platform":"keywords","action":"ideas","params":{"keywords":["serp api pricing"]}}'
```

> **Run line 3 in 30s (2 ways):** **[No-Signup Key from $10 (`/en/prepaid`) →](https://everyinfra.com/en/prepaid?ref=d2-pf-serp-b1)** (instant key after payment, no account needed; agents read [`auth.md`](https://everyinfra.com/auth.md)) · or **[Sign-In Console (`/app`) →](https://everyinfra.com/app?ref=d2-serpaudit-app-b2&ui_locales=en)** (`$0/mo` USD pay-as-you-go from `$0.56/1K`, Failed synchronous calls are not charged). Neutral MIT tool: 100% local & ad-free on clean `200 OK` runs.
[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/serpapi-cost-auditor-cli/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/serpapi-cost-auditor-cli)

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/serpapi-cost-auditor-cli/main/assets/hero-demo.gif" alt="serpapi-cost-auditor-cli live CLI & MCP terminal demo" width="820" />
</p>

## Quick Install (Claude Code / Codex / Cursor / VS Code / CLI)

```bash
claude mcp add serpapi-auditor -- npx -y serpapi-cost-auditor-cli mcp
codex mcp add serpapi-auditor -- npx -y serpapi-cost-auditor-cli mcp
uvx serpapi-cost-auditor-cli mcp
```

## CLI Examples

```bash
# Audit monthly & annual USD spend at 15,000 Google SERP searches/mo
npx -y serpapi-cost-auditor-cli audit --searches 15000 --engine google --pretty

# Migrate a SerpApi snippet to direct REST code
npx -y serpapi-cost-auditor-cli migrate 'https://serpapi.com/search.json?engine=google_news&q=ai+agents' --pretty
```


## Try Asking Your AI Agent (Zero-Config Prompts)

- "Audit our SerpApi Production ($150/mo) pricing for 15,000 Google SERP searches vs pay-as-you-go $0.69/1K."
- "Convert this SerpApi Python GoogleSearch(engine=google_news) snippet into Python, Node.js, and cURL."
- "Diagnose this SerpApi HTTP 429 run-out-of-searches error and map our engines."

### Instant 0-Config CLI Test

```bash
npx -y serpapi-cost-auditor-cli audit --searches 15000 --engine google --pretty
```

## Zero-Signup Live Sandbox (30 Free Calls · No Credit Card)

Test EveryInfra's live data API directly from your terminal or AI agent without signing up first (`HTTP 200`, pay-as-you-go USD (no monthly subscription, from $10 at /en/prepaid), `24h` TTL, `1` token/day per network SGT, sync single-target endpoints `<= $0.006/call`):
```bash
# 1. Claim a zero-signup sandbox token (returns HTTP 200 with ei_sbx_... Bearer token)
SBX_TOKEN=$(curl -sS -X POST https://api.everyinfra.com/api/v1/sandbox/token \
  -H "Content-Type: application/json" \
  -d '{"ref":"d2-serpaudit-gh-b1","client_name":"serpapi-cost-auditor-cli"}' | node -e "console.log(JSON.parse(require('fs').readFileSync(0,'utf8')).token || '')")

# 2. Run a live structured data call immediately ($0 signup, $0 card)
curl -sS -X POST https://api.everyinfra.com/api/v1/social \
  -H "Authorization: Bearer $SBX_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"platform":"github","action":"repository","params":{"url":"https://github.com/modelcontextprotocol/servers"}}'

# 3. Inspect live platform/capability counts & USD tiers (no auth)
curl -sS https://api.everyinfra.com/api/v1/stats.json
```

- Full API Docs: [everyinfra.com/en/docs](https://everyinfra.com/en/docs) · Vertical Pricing: [https://everyinfra.com/app?ref=d2-serpaudit-gh-b1&ui_locales=en](https://everyinfra.com/app?ref=d2-serpaudit-gh-b1&ui_locales=en)

## Architecture (Zero-Key Local Execution)

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/serpapi-cost-auditor-cli/main/assets/architecture.svg" alt="serpapi-cost-auditor-cli offline deterministic architecture" width="880" />
</p>

## Related Migration & Benchmark Guides

- [DataForSEO Alternatives for Search & SERP Pipelines](https://everyinfra.com/en/blog/dataforseo-alternatives?ref=d2-serp-cli-b1) — Pay-per-success USD comparison without monthly minimums.
- [Exa vs Tavily Search API Comparison](https://everyinfra.com/en/blog/exa-vs-tavily-search-api-comparison?ref=d2-serp-cli-b1) — Latency, freshness, and AI-agent search retrieval benchmark.

## License

MIT

<!-- d2-g1-benchmarks-2026-12-23:start -->
## Live Production Benchmarks & Guides (2026)

Verified against EveryInfra's live catalog (**176 platforms / 1,818 data capabilities · 17 AI search tools**, pay-as-you-go USD from `$0.56/1K`, `$0/mo` subscription — [open `/app`](https://everyinfra.com/app?ref=d2-serpaudit-g1-b2&ui_locales=en)):

- [SerpApi Google AI Overview Pricing & Migration Guide (2026)](https://everyinfra.com/en/blog/serpapi-google-ai-overview-pricing-migration?ref=d2-serpaudit-g1-b2)
- [SerpApi eBay 503 & Google AI Overview 400 Failover API](https://everyinfra.com/en/blog/serpapi-ebay-503-ai-overview-400-failover-api?ref=d2-serpaudit-g1-b2)
- [Google News API Alternatives & Search Editions in Python](https://everyinfra.com/en/blog/google-news-api-alternatives-search-editions-python?ref=d2-serpaudit-g1-b2)
<!-- d2-g1-benchmarks-2026-12-23:end -->

<!-- mcp-name: io.github.open-data-benchmarks/serpapi-cost-auditor-cli -->
