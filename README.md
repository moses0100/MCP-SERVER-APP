# MCP Server App

MCP server built with [xmcp](https://xmcp.dev).

## Getting started

```bash
npm install
npm run dev
```

The server runs at `http://127.0.0.1:3001/mcp`.

## Structure

- `src/tools` – each file exports `schema`, `metadata` and a default handler
- `src/prompts` – prompt templates
- `src/resources` – resources

## Build

```bash
npm run build
npm start
```
