# Xiaoma Motion Deck remote client

This private client bundle contains only the `xiaoma-motion-deck` Agent Skill, compact authoring references, and remote MCP configuration templates. It contains no compiler, MCP server, runtime, catalog, historical gallery archive, media, or credential.

## 1. Set the private token

The hosted endpoint is already configured as `https://mcp.framepony.cn/mcp`. Ask the service owner for a Bearer token through a separate trusted channel. Keep the token in a user environment variable; never paste it into a prompt, DeckSpec, URL, repository, or shared chat.

```bash
export XIAOMA_HTTP_BEARER_TOKEN='<private-token>'
```

Persist it using your operating system's secret manager or protected shell configuration. Do not commit it.

## 2. Install the Skill

Copy the included `skills/xiaoma-motion-deck` directory to exactly one host location:

| Host | User Skill destination | Invoke or reload |
|---|---|---|
| Codex | `${CODEX_HOME:-~/.codex}/skills/xiaoma-motion-deck` | start a new task and invoke `$xiaoma-motion-deck` |
| Claude Code | `~/.claude/skills/xiaoma-motion-deck` | invoke `/xiaoma-motion-deck` |
| Gemini CLI | `~/.gemini/skills/xiaoma-motion-deck` | run `/skills reload` |
| Cursor | `~/.cursor/skills/xiaoma-motion-deck` | open a new Agent chat if discovery is stale |

Do not rename the Skill directory or its `name: xiaoma-motion-deck` frontmatter.

## 3. Configure the remote MCP

Back up the existing host configuration and merge the single `xiaoma-motion-deck` entry. Do not replace an entire existing file with a fragment.

### Codex

Merge `configs/codex.config.toml` into `~/.codex/config.toml`, export the token variable, and start a new task. Codex reads the Bearer value directly from `XIAOMA_HTTP_BEARER_TOKEN`.

### Claude Code

Merge `configs/claude.mcp.json` into a project `.mcp.json` or add the equivalent user-scoped entry in `~/.claude.json`. Claude Code expands `${XIAOMA_HTTP_BEARER_TOKEN}` in HTTP headers.

### Gemini CLI

`configs/gemini.settings.template.json` is a review template, not a promise that every Gemini CLI version expands environment variables inside remote headers. The documented fallback expands the token in your shell while adding a user-scoped server:

```bash
gemini mcp add --scope user --transport http \
  --header "Authorization: Bearer ${XIAOMA_HTTP_BEARER_TOKEN}" \
  xiaoma-motion-deck 'https://mcp.framepony.cn/mcp'
```

This fallback may store the expanded header in the user settings file. Restrict that file to the current user and never commit it. Keep `trust: false` so tool calls still require review.

### Cursor

Merge `configs/cursor.mcp.json` into `~/.cursor/mcp.json` or project `.cursor/mcp.json`, then restart the Agent connection. The template uses Cursor's `${env:NAME}` form. Confirm the installed Cursor version resolves the header rather than sending the placeholder literally.

## 4. Verify without building

Ask the host agent to use `$xiaoma-motion-deck` or `/xiaoma-motion-deck`, call `search_art_directions` for brand `Google` with avoid terms `glass` and `cyberpunk`, and call `search_compositions` for semantic type `statement`. The first call must return three registered non-glass routes; the second must return exactly four QA-passed statement structures. Real structured results prove both Skill discovery and MCP connectivity. Do not continue if the agent simulates a result or falls back to local HTML.

## 5. Build and collect the artifact

The Skill validates and resolves an inline DeckSpec before calling the remote builder with browser QA. A successful response includes a short-lived authenticated `downloadUrl`, expiry, and SHA-256 checksum. Download promptly using the same Bearer authorization.

## Bundle integrity

`manifest.json` lists every allowlisted payload file and its SHA-256. `SHA256SUMS` covers those payload files plus the manifest. The adjacent `.tar.gz.sha256` file covers the complete archive.

## Share this client without sharing source

Send the complete `xiaoma-motion-deck-remote-client.tar.gz` archive. It contains the remote Skill and configuration templates for all four hosts, but no compiler source or credential. Send each recipient's Bearer token separately through a trusted channel. Do not send the server repository, npm engine package, or the owner's connection file.
