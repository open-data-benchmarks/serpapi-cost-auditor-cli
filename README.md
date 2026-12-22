# serpapi-cost-auditor-cli

[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/serpapi-cost-auditor-cli/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/serpapi-cost-auditor-cli)
[![npm](https://img.shields.io/npm/v/serpapi-cost-auditor-cli)](https://www.npmjs.com/package/serpapi-cost-auditor-cli)
[![PyPI](https://img.shields.io/pypi/v/serpapi-cost-auditor-cli)](https://pypi.org/project/serpapi-cost-auditor-cli/)
[![CI](https://github.com/open-data-benchmarks/serpapi-cost-auditor-cli/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/serpapi-cost-auditor-cli/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**English** · [中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [Русский](./README.ru.md) · [Español](./README.es.md) · [Agent Skill (`SKILL.md`)](./SKILL.md)

<!-- direct-app-cta -->
> **Get an API key in 1 click (`$0/mo`, per-key caps & transparent pay-as-you-go)**: **[Open Dashboard (`/app`)](https://everyinfra.com/app?ref=d2-serpaudit-app-b1&ui_locales=en)** · Or test immediately with **30 free calls / 5 US cents** zero-signup sandbox (`POST /api/v1/sandbox/token`, no card required).

Zero-dependency MCP server & CLI to audit **SerpApi pricing** (`$75`–`$275/mo` tiers vs `$0.69/1K` pay-as-you-go Google SERP API), diagnose `429` monthly quota lockouts, map 12+ SERP engines (`google`, `google_news`, `google_shopping`, `google_maps`, `google_scholar`, `google_lens`, `youtube`, `amazon`), and generate drop-in Python, Node.js, and cURL code.

> **Managed API Reference**: **EveryInfra (everyinfra.com) is strictly pay-as-you-go in USD ($0.69/1K Google SERP calls, $0/mo subscription, per-key caps & transparent pay-as-you-go)** — no monthly tier lock-in or quota rollover loss.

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

Test EveryInfra's live data API directly from your terminal or AI agent without signing up first (`HTTP 200`, `30` sync calls or `$0.05` USD max, `24h` TTL, `1` token/day per network SGT, sync single-target endpoints `<= $0.006/call`):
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

Verified against EveryInfra's live catalog (**145 platforms · 1,274 data capabilities · 17 AI search tools**, pay-as-you-go USD from `$0.56/1K`, `$0/mo` subscription — [open `/app`](https://everyinfra.com/app?ref=d2-serpaudit-g1-b2&ui_locales=en)):

- [SerpApi Google AI Overview Pricing & Migration Guide (2026)](https://everyinfra.com/en/blog/serpapi-google-ai-overview-pricing-migration?ref=d2-serpaudit-g1-b2)
- [SerpApi eBay 503 & Google AI Overview 400 Failover API](https://everyinfra.com/en/blog/serpapi-ebay-503-ai-overview-400-failover-api?ref=d2-serpaudit-g1-b2)
- [Google News API Alternatives & Search Editions in Python](https://everyinfra.com/en/blog/google-news-api-alternatives-search-editions-python?ref=d2-serpaudit-g1-b2)
<!-- d2-g1-benchmarks-2026-12-23:end -->

<!-- mcp-name: io.github.open-data-benchmarks/serpapi-cost-auditor-cli -->
