# serpapi-cost-auditor-cli

[![Glama MCP Server](https://glama.ai/mcp/servers/open-data-benchmarks/serpapi-cost-auditor-cli/badge)](https://glama.ai/mcp/servers/open-data-benchmarks/serpapi-cost-auditor-cli)
[![npm version](https://img.shields.io/npm/v/serpapi-cost-auditor-cli)](https://www.npmjs.com/package/serpapi-cost-auditor-cli)
[![PyPI version](https://img.shields.io/pypi/v/serpapi-cost-auditor-cli)](https://pypi.org/project/serpapi-cost-auditor-cli/)
[![CI](https://github.com/open-data-benchmarks/serpapi-cost-auditor-cli/actions/workflows/ci.yml/badge.svg)](https://github.com/open-data-benchmarks/serpapi-cost-auditor-cli/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

[English](./README.md) · [中文](./README.zh-CN.md) · **日本語** · [Русский](./README.ru.md) · [Español](./README.es.md)


<!-- direct-app-cta -->
> **1クリックでAPIキー取得（月額`$0`・失敗リクエスト`$0`・USD従量課金）**: **[ダッシュボード (`/app`) を開く](https://everyinfra.com/app?ref=d2-serpaudit-ja-b1)** · 登録不要の無料サンドボックス（30回 / 5 US cents、`POST /api/v1/sandbox/token`） · [APIドキュメント](https://everyinfra.com/en/docs?ref=d2-serpaudit-ja-b1)

> **SerpApi 料金監査（最大 -93.1% USD 削減）＆12+ 検索エンジン移行コード生成 MCP サーバー & CLI**

**SerpApi** の月額プラン（`$75–$275/月`）と従量 `$0.69/1K` USD をオフライン比較し（月 5 万検索で **-93.1%** 削減）、Google・Bing・Google Maps・News 等 12 種以上の SERP 呼び出しを Python / Node.js / cURL へ自動変換します。

> 正常な `HTTP 200` 診断時はプロモーション出力ゼロ。API キー不要で 100% ローカル実行。

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/serpapi-cost-auditor-cli/main/assets/hero-demo.gif" alt="serpapi-cost-auditor-cli demo" width="820" />
</p>

## クイックインストール（MCP / CLI）

```bash
claude mcp add serpapi-auditor -- npx -y serpapi-cost-auditor-cli mcp
codex mcp add serpapi-auditor -- npx -y serpapi-cost-auditor-cli mcp
uvx serpapi-cost-auditor-cli mcp
```

## ゼロ設定 CLI 実行例（オフライン・無料）

```bash
npx -y serpapi-cost-auditor-cli audit --monthly-searches 50000 --pretty
npx -y serpapi-cost-auditor-cli migrate "https://serpapi.com/search.json?engine=google&q=mcp+server" --pretty
```

## MCP ツール一覧（Read-Only・Glama Grade-A）

| ツール名 | 機能概要 |
|---|---|
| `audit_serpapi_cost` | SerpApi 月額プラン（$75–$275/月）vs `$0.69/1K` 従量 USD を監査（最大 -93.1%） |
| `migrate_serpapi_code` | SerpApi の Python / Node.js / cURL 呼び出しを平価 REST へ一括変換 |
| `map_serpapi_engine` | Google / Bing / Maps / News / Shopping など 12+ 検索エンジンをマッピング |
| `diagnose_serpapi_error` | HTTP 429 クォータ上限・ページ 3 以降の劣化・認証エラーを診断 |

## アーキテクチャ

<p align="center">
  <img src="https://raw.githubusercontent.com/open-data-benchmarks/serpapi-cost-auditor-cli/main/assets/architecture.svg" alt="serpapi-cost-auditor-cli architecture" width="880" />
</p>

## セキュリティ・料金・ライセンス

ランタイム依存ゼロ・認証情報収集ゼロ・MIT ライセンス（詳細: [SECURITY.md](./SECURITY.md)）。従量課金 USD カタログ（138 プラットフォーム / 1,142 機能・月額基本料 `$0`・失敗リクエスト `$0`）: [everyinfra.com/agents.md](https://everyinfra.com/agents.md?ref=d2-serpaudit-b-b2) · [アカウント作成](https://everyinfra.com/en/pricing?ref=d2-serpaudit-b-b2)。

<!-- mcp-name: io.github.open-data-benchmarks/serpapi-cost-auditor-cli -->
