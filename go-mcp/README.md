# luma-mcp

[MCP](https://modelcontextprotocol.io) server exposing the Luma SDK as
2 agent tools, `luma_list` and `luma_load`, built on the
[official Go MCP SDK](https://github.com/modelcontextprotocol/go-sdk) and
the sibling Go SDK at `../go`. Runs over **stdio** (default, for spawnable installs)
or **streamable HTTP** (one shared server for several agents).

The server only reads. Create, update and remove become tools too when the
SDK's own model sets `main: kit: target: 'go-mcp': tool: write: true`; they are off by default, as an agent calling
them changes the API's data.

## Examples

```sh
# 1. Build a native binary (-> dist/<os>-<arch>/luma-mcp)
make build

# 2. Provide credentials via the environment
export LUMA_APIKEY=apikey_xxx

# 3a. Install into Claude Code over stdio (most common)
claude mcp add --scope user luma \
  -- /absolute/path/to/luma-mcp -transport stdio

# 3b. …or run a shared HTTP server instead
./luma-mcp -transport http -addr :8080
```

Tool-call arguments (what an agent sends):

```jsonc
// luma_list: first page of records
{ "entity": "calendar_admin" }

// luma_load: one record
{ "entity": "api_key", "query": { "id": "example_id" } }
```

> The rest of this guide follows the [Diátaxis](https://diataxis.fr) framework:
> a hands-on **Tutorial**, task-focused **How-to guides**, a factual
> **Reference**, and background **Explanation**.

## Tutorial: install and call a tool

1. **Build** the server from this `go-mcp/` directory:

   ```sh
   make build          # -> dist/<os>-<arch>/luma-mcp
   ```

2. **Set your API key:**

   ```sh
   export LUMA_APIKEY=apikey_xxx
   ```

3. **Install it into Claude Code** (stdio transport):

   ```sh
   claude mcp add --scope user luma \
     -- "$PWD"/dist/*/luma-mcp -transport stdio
   ```

4. **Restart Claude Code.** The `luma_list` and `luma_load` tools now appear in new
   sessions. Ask the agent to *"list calendar_admin using luma"*
   and it calls `luma_list` with `{"entity":"calendar_admin"}`.

## How-to guides

### Authenticate and choose an environment

Configuration is read from the environment — nothing is written to disk:

```sh
export LUMA_APIKEY=apikey_xxx             # API key
export LUMA_BASE=https://api.example.com  # optional: override the API base URL
```

Set these in the shell that launches the server (or in the `claude mcp add`
environment) so every tool call is authenticated.

### Run as a shared HTTP server

```sh
./luma-mcp -transport http -addr :8080
```

Streamable HTTP lets several agents share one running process; stdio (the
default) spawns a fresh process per client.

### Call the `luma_list` tool

Args: `entity` (required), `query` (optional: filter map; cover_image, event_blast, event_coupon, guest, place and ticket_type need one naming the parent, and for the others omit it for the first page).
Returns the first page of records as JSON:

```jsonc
{ "entity": "calendar_admin" }
```

### Call the `luma_load` tool

Args: `entity` (required), `query` (required: match map naming the record by its identifying fields).
Returns the record as JSON:

```jsonc
{ "entity": "api_key", "query": { "id": "example_id" } }
```

### Turn on the write tools

In the SDK's own model (`.sdk/model/sdk.aontu`), then regenerate:

```
main: kit: target: 'go-mcp': tool: write: true
```

### Cross-compile release binaries

```sh
make build       # native binary for this machine
make build-all   # linux/darwin/windows x amd64/arm64, under dist/<os>-<arch>/
```

## Reference

### Tools

| Tool | Args | Returns | MCP hints |
|------|------|---------|-----------|
| `luma_list` | `entity`, `query` (optional map) | The first page of records as JSON | read-only |
| `luma_load` | `entity`, `query` (required map) | The record as JSON | read-only |

On error, a tool returns an MCP error result (`isError: true`) whose text is the
failure message (e.g. unknown entity, or an API error).

### Entities

Each tool takes as its `entity` argument one of the entities that has its
operation, of the 35 the SDK has:

| Tool | Entities |
|------|----------|
| `luma_list` | calendar_admin, calendar_coupon, calendar_event, contact, contact_tag, cover_image, event_blast, event_coupon, event_tag, guest, membership_tier, organization_admin, organization_calendar, organization_event, place, ticket_type, webhook |
| `luma_load` | api_key, calendar, calendar_event, entity_lookup, event, event_blast, guest, ticket_type, user, webhook |

JSON schemas are emitted by the SDK from each tool's argument struct's
`json` / `jsonschema` tags — no schema is hand-written. Each tool's
`entity` is an `enum` of the entities in its row, so the server refuses
any other before it runs a call.

### Transports & flags

| Flag | Default | Purpose |
|------|---------|---------|
| `-transport` | `stdio` | `stdio` (spawnable) or `http` (streamable HTTP). |
| `-addr` | `:8080` | Listen address for the `http` transport. |

### Environment variables

| Variable | Purpose |
|----------|---------|
| `LUMA_APIKEY` | API key sent with every request. |
| `LUMA_BASE` | Optional override of the API base URL. |

### Smoke test via HTTP (raw JSON-RPC)

```sh
./luma-mcp -transport http -addr :18080 &

# initialize, grab the session id
curl -sN -X POST http://localhost:18080 \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -D headers \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"smoke","version":"0"}}}'

SESSION=$(awk '/Mcp-Session-Id/ {print $2}' headers | tr -d '\r')

curl -sN -X POST http://localhost:18080 \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -H "Mcp-Session-Id: $SESSION" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"luma_list","arguments":{"entity":"calendar_admin"}}}'
```

## Explanation

### How tools map to the SDK

`main.go` builds the SDK client (configured from the environment) and registers
one tool per operation the SDK's entities have. Each dispatches on the
`entity` argument to the matching entity in the sibling Go SDK at `../go`,
calls its operation, unwraps the `Entity` wrappers to plain data, and returns
it as pretty-printed JSON.

### Why two transports

**stdio** is the standard for agent hosts that spawn a server per client
(Claude Code's `claude mcp add`). **streamable HTTP** keeps one process running
that many agents can share — handy for a long-lived deployment.

### Schema generation

The input schema is derived from each tool's argument struct's `json` /
`jsonschema` tags at registration time, so the advertised tool schema can
never drift from the code that consumes it. The `entity` enum comes from the
same list the tool is registered for.

## Generated by

sdkgen `go-mcp` target. See the target source under `.sdk/src/cmp/go-mcp/` in
this repo, or upstream at
`github.com/voxgig/sdkgen/project/.sdk/src/cmp/go-mcp/`.
