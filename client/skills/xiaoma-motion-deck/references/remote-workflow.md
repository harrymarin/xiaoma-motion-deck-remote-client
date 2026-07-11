# Remote MCP workflow

The remote service is the only execution layer. Keep the complete DeckSpec inline in tool arguments and never ask the client machine to locate a Xiaoma compiler. The distributed client currently targets `https://mcp.framepony.cn/mcp`; authentication comes from the host's protected `XIAOMA_HTTP_BEARER_TOKEN` environment variable, never from this Skill.

## Tool order

| Stage | Tool | Required result |
|---|---|---|
| Art direction | `search_art_directions` | three visually distant registered strategies from a structured visual intent |
| Visual world override | `search_visual_worlds` | one exact world only when deliberately overriding the selected strategy |
| Structural composition | `search_compositions` | one exact QA-passed ID for the matching semantic type, or keep `auto` |
| Motion research | `search_effects` | executable Core IDs filtered by role, type, locale, and energy |
| Historical motif research | `search_legacy_motifs` | reference metadata or executable compatible-subset Visual-DNA role bank; never raw source |
| Exact inspection | `get_effect_manifest` | compatibility, cost, lifecycle, fallback, or reconstruction fidelity |
| Scene planning | `recommend_motion_recipe` | locale-safe motion recipe and likely effect roles |
| Contract check | `validate_deck_spec` | `ok: true`; otherwise exact paths to fix |
| Deterministic preview | `resolve_deck_effects` | lock-ready composition/effect resolution without a build |
| Production | `build_html_deck` | offline artifact plus browser QA and checksum |

Search before authoring exact IDs. Validate before resolve. Resolve before build. Build again after every DeckSpec change.

Call `search_art_directions` first. Keep `artDirection: "auto"` and `world: "auto"` for normal work; `runIndex` 0/1/2 selects the three stable candidate lanes. `search_visual_worlds` remains available for intentional overrides.

## Remote-safe build boundary

Send one inline object:

```json
{
  "spec": { "schemaVersion": 1, "slides": [] },
  "offline": true,
  "runQa": true,
  "screenshots": true
}
```

The real `spec` must be complete. Remote builds reject local or server paths, non-offline output, and path-oriented options. This client bundle cannot upload local images; omit media rather than inventing a path or network dependency.

## Recovery

- Tool missing or server unavailable: stop and ask the user to configure the remote MCP. Do not simulate a tool result.
- `validate_deck_spec` fails: fix every `detail.path`, then call it again with the entire object.
- Unknown ID: search again and use an exact returned ID or `auto`.
- Unknown or cross-semantic composition: return to `composition: "auto"` unless the service exposes a current exact registered ID; never guess or patch CSS.
- Build concurrency or busy response: preserve the validated DeckSpec and retry after the returned delay.
- QA error: revise content or semantics first; rebuild and rerun QA.
- Artifact expired: call `build_html_deck` again. Never claim an expired URL is deliverable.

The artifact endpoint uses the same Bearer authorization as MCP. Never print, store, or place the token in a DeckSpec, prompt, URL, or report.
