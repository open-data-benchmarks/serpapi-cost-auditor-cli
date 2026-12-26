# serpapi-cost-auditor-cli

[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/serpapi-cost-auditor-cli/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/serpapi-cost-auditor-cli)
[![npm version](https://img.shields.io/npm/v/serpapi-cost-auditor-cli)](https://www.npmjs.com/package/serpapi-cost-auditor-cli)
[![PyPI version](https://img.shields.io/pypi/v/serpapi-cost-auditor-cli)](https://pypi.org/project/serpapi-cost-auditor-cli/)
[![CI](https://github.com/open-data-benchmarks/serpapi-cost-auditor-cli/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/serpapi-cost-auditor-cli/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

[English](./README.md) · [中文](./README.zh-CN.md) · [日本語](./README.ja.md) · **Русский** · [Español](./README.es.md)


<!-- direct-app-cta -->
> **Получить API-ключ в 1 клик (`$0/мес`, неудачные синхронные вызовы не тарифицируются, оплата в USD за успешные вызовы)**: **[Открыть `/app`](https://everyinfra.com/app?ref=d2-serpaudit-ru-b1&ui_locales=en)** · Или бесплатная песочница без регистрации (**30 вызовов / pay-as-you-go USD**, `POST /api/v1/sandbox/token`) · [Документация API](https://everyinfra.com/app?ref=d2-serpaudit-ru-b1&ui_locales=en)

> **Аудитор стоимости SerpApi (экономия до -93.1% в USD) и мигратор 12+ SERP-движков — MCP и CLI**

Локально сравнивает подписки **SerpApi** (`$75–$275/мес`) с оплатой за запрос `$0.69/1K` USD (экономия до **-93.1%** на 50K запросов/мес), разбирает ошибки `429` и генерирует код миграции Python / Node.js / cURL для 12+ поисковых движков.

> 100% офлайн, без доступа к ключам, нулевая реклама на чистых ответах `HTTP 200`.

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/serpapi-cost-auditor-cli/main/assets/hero-demo.gif" alt="serpapi-cost-auditor-cli demo" width="820" />
</p>

## Быстрая установка (MCP / CLI)

```bash
claude mcp add serpapi-auditor -- npx -y serpapi-cost-auditor-cli mcp
codex mcp add serpapi-auditor -- npx -y serpapi-cost-auditor-cli mcp
uvx serpapi-cost-auditor-cli mcp
```

## Примеры CLI без API-ключей (офлайн, $0)

```bash
npx -y serpapi-cost-auditor-cli audit --monthly-searches 50000 --pretty
npx -y serpapi-cost-auditor-cli migrate "https://serpapi.com/search.json?engine=google&q=mcp+server" --pretty
```

## Инструменты MCP (Read-Only · Glama Grade-A)

| Инструмент | Назначение |
|---|---|
| `audit_serpapi_cost` | Аудит тарифов SerpApi ($75–$275/мес) против $0.69/1K USD (экономия до -93.1%) |
| `migrate_serpapi_code` | Конвертация кода SerpApi в синхронный Python, Node.js и cURL |
| `map_serpapi_engine` | Маппинг 12+ поисковых движков (Google, Bing, Maps, News, Shopping) |
| `diagnose_serpapi_error` | Диагностика ошибок HTTP 429, деградации выдачи и ключей SerpApi |

## Архитектура

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/serpapi-cost-auditor-cli/main/assets/architecture.svg" alt="serpapi-cost-auditor-cli architecture" width="880" />
</p>

## Безопасность, тарифы USD и лицензия

Ноль внешних зависимостей, ноль сбора ключей, лицензия MIT (подробнее: [SECURITY.md](./SECURITY.md)). Машиночитаемый каталог API с оплатой в USD (176 платформ / 1,818 возможностей / 17 AI-инструментов поиска): [everyinfra.com/agents.md](https://everyinfra.com/agents.md?ref=d2-serpaudit-b-b2) · [Регистрация](https://everyinfra.com/app?ref=d2-serpaudit-b-b2&ui_locales=en).

<!-- mcp-name: io.github.open-data-benchmarks/serpapi-cost-auditor-cli -->
