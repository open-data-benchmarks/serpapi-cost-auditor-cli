# serpapi-cost-auditor-cli

[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/serpapi-cost-auditor-cli/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/serpapi-cost-auditor-cli)
[![npm version](https://img.shields.io/npm/v/serpapi-cost-auditor-cli)](https://www.npmjs.com/package/serpapi-cost-auditor-cli)
[![PyPI version](https://img.shields.io/pypi/v/serpapi-cost-auditor-cli)](https://pypi.org/project/serpapi-cost-auditor-cli/)
[![CI](https://github.com/open-data-benchmarks/serpapi-cost-auditor-cli/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/serpapi-cost-auditor-cli/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

[English](./README.md) · [中文](./README.zh-CN.md) · [日本語](./README.ja.md) · [Русский](./README.ru.md) · **Español**


<!-- direct-app-cta -->
> **Obtén tu API Key en 1 clic (`$0/mes`, llamadas síncronas fallidas sin cobro, pago por uso en USD)**: **[Abrir `/app`](https://everyinfra.com/app?ref=d2-serpaudit-es-b1&ui_locales=en)** · O prueba sin registro con **30 llamadas / pay-as-you-go USD** (`POST /api/v1/sandbox/token`) · [Documentación API](https://everyinfra.com/app?ref=d2-serpaudit-es-b1&ui_locales=en)

> **Auditor de costes de SerpApi (ahorro hasta -93.1% en USD) y migrador de 12+ motores SERP — MCP y CLI**

Compara los planes mensuales de **SerpApi** (`$75–$275/mes`) frente a `$0.69/1K` en USD pago por uso (hasta **-93.1%** de ahorro en 50K búsquedas/mes), diagnostica errores `429` y genera código Python / Node.js / cURL para más de 12 motores SERP.

> 100% offline, sin credenciales y cero campos promocionales en respuestas `HTTP 200`.

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/serpapi-cost-auditor-cli/main/assets/hero-demo.gif" alt="serpapi-cost-auditor-cli demo" width="820" />
</p>

## Instalación rápida (MCP / CLI)

```bash
claude mcp add serpapi-auditor -- npx -y serpapi-cost-auditor-cli mcp
codex mcp add serpapi-auditor -- npx -y serpapi-cost-auditor-cli mcp
uvx serpapi-cost-auditor-cli mcp
```

## Ejemplos CLI sin configuración (offline, $0)

```bash
npx -y serpapi-cost-auditor-cli audit --monthly-searches 50000 --pretty
npx -y serpapi-cost-auditor-cli migrate "https://serpapi.com/search.json?engine=google&q=mcp+server" --pretty
```

## Herramientas MCP (Solo lectura · Glama Grade-A)

| Herramienta | Descripción |
|---|---|
| `audit_serpapi_cost` | Audita planes de SerpApi ($75–$275/mes) frente a $0.69/1K USD (ahorro hasta -93.1%) |
| `migrate_serpapi_code` | Convierte llamadas de SerpApi a código directo en Python, Node.js y cURL |
| `map_serpapi_engine` | Mapea más de 12 motores SERP (Google, Bing, Maps, News, Shopping) |
| `diagnose_serpapi_error` | Diagnostica errores HTTP 429, límites de cuota y fallos en SerpApi |

## Arquitectura

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/serpapi-cost-auditor-cli/main/assets/architecture.svg" alt="serpapi-cost-auditor-cli architecture" width="880" />
</p>

## Seguridad, precios en USD y licencia

Cero dependencias en tiempo de ejecución, cero recolección de credenciales, licencia MIT (ver [SECURITY.md](./SECURITY.md)). Catálogo API en USD pago por uso (176 plataformas / 1,818 capacidades, mínimo `$0/mes`, fallos `$0`): [everyinfra.com/agents.md](https://everyinfra.com/agents.md?ref=d2-serpaudit-b-b2) · [Crear cuenta](https://everyinfra.com/app?ref=d2-serpaudit-b-b2&ui_locales=en).

<!-- mcp-name: io.github.open-data-benchmarks/serpapi-cost-auditor-cli -->
