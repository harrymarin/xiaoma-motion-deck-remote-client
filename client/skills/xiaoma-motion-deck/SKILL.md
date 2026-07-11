---
name: xiaoma-motion-deck
description: Create Chinese-first or equally polished bilingual immersive paged websites through a configured Xiaoma Motion Deck remote MCP server. Use for HTML PPT, animated keynote, product launch, cinematic web story, motion-rich presentation, three visual director proposals, style selection, or page-level redirection when no local Xiaoma compiler is installed.
---

# Xiaoma Motion Deck Remote Client

Create the result through the configured `xiaoma-motion-deck` MCP server at the owner-provided HTTPS endpoint. This remote-client Skill contains no compiler, runtime, catalog, gallery source, credential, or local CLI. Do not look for local Xiaoma scripts and do not hand-code a replacement HTML slide system. If the MCP is missing or unauthorized, stop and ask for connection setup; never imitate the service locally.

## Non-negotiable outcome

- Default to `zh-CN`. For bilingual work, write Chinese and English independently at equal editorial quality.
- Build a full-viewport, website-like `web-story`, not a conventional boxed PPT.
- Make motion rich but directed: vary composition and effect roles, preserve reading pauses, and reserve the highest energy for narrative peaks.
- Write a structured `visualIntent`; keep `artDirection: "auto"` and `world: "auto"` so the service chooses one coherent registered strategy instead of a brand stereotype.
- Never invent a world, effect, scene, composition, chrome, recipe, or tool result. Use exact IDs returned by MCP or the service's published registry.
- Never claim completion unless remote browser QA reports zero errors.

## Run this MCP-only workflow

1. Turn the material into a brief: audience, occasion, decision, language mode, duration, tone, and one-sentence claim spine. Read [quality-bar.md](references/quality-bar.md).
2. Author one neutral complete inline DeckSpec with `artDirection: "auto"`, `world: "auto"`, and a detailed `visualIntent`.
3. Call `propose_director_routes`. Present all three returned summaries and ask the user to select one exact proposal ID. Keep content identical; never merge routes, invent a fourth route, or silently choose.
4. Continue only with the selected proposal's exact `spec`. Call `search_art_directions` only when explaining the registered candidate pool.
5. Keep the selected proposal's registered world. Call `search_visual_worlds` only for a deliberate override.
6. Map every claim to a semantic type using [deckspec-quickstart.md](references/deckspec-quickstart.md). Keep one claim per scene. Use `composition: "auto"`; semantic type, Art Direction, scene, and composition are independent. Call `search_compositions` when an explicit registered composition or safe fallback needs to be inspected—never guess an ID.
7. Call `search_effects`, `search_legacy_motifs`, or `recommend_motion_recipe` only when refining an important scene. Never execute a raw historical project.
8. Call `validate_deck_spec` and `resolve_deck_effects` on the selected proposal. Fix every invalid path and review composition, world, effect, interaction, fallback, and energy sequences.
9. Call `build_html_deck` with only:

```json
{
  "spec": {},
  "offline": true,
  "runQa": true,
  "screenshots": true
}
```

Replace the empty object with the validated DeckSpec. Never send `specPath`, `baseDirectory`, `outputDirectory`, or `browserExecutable` to the remote server.
10. If QA contains an error, fix the DeckSpec and rebuild. When it passes, report the artifact `downloadUrl`, `sha256`, `expiresAt`, page count, language mode, selected world, Core coverage, and warnings.
11. When one page needs a new treatment, call `propose_page_directions` with the latest selected spec and exact slide ID. Present all three content-preserving alternatives, then rebuild only the selected proposal spec with QA.

## Keep model freedom in the right place

The model owns narrative judgment, writing, evidence selection, semantic page choice, and pacing. The remote compiler owns registered composition selection, executable IDs, layout, motion lifecycle, navigation, offline packaging, and QA.

- Do not create CSS, JavaScript, animation code, or a second runtime.
- Do not use an ID from memory. Query it in the current task.
- Keep `composition` on `auto` unless the service returned or published an exact registered ID for the matching semantic type. Never guess an `xm.composition.*` value.
- Do not shrink overloaded copy until it technically fits. Split the idea or choose a better semantic type.
- Do not add fake facts, metrics, quotes, sources, people, or customer results.
- Do not treat all scenes as equal. Use an intentional energy curve such as `5 → 3 → 2 → 3 → 4 → 5`.

## References

- MCP order, safe inputs, and recovery: [remote-workflow.md](references/remote-workflow.md)
- DeckSpec skeleton and semantic contracts: [deckspec-quickstart.md](references/deckspec-quickstart.md)
- Chinese, bilingual, narrative, motion, and QA quality: [quality-bar.md](references/quality-bar.md)
