# DeckSpec v1 quickstart

The remote validator is the source of truth. Start with this shape and use only world or effect IDs returned in the current MCP session.

```json
{
  "schemaVersion": 1,
  "meta": { "title": "项目标题", "author": "作者" },
  "locales": ["zh-CN"],
  "primaryLocale": "zh-CN",
  "bilingualLayout": "stacked",
  "theme": "cinematic",
  "motionMode": "maximalist",
  "experienceMode": "web-story",
  "artDirection": "auto",
  "visualIntent": {
    "brand": "Google",
    "subject": "AI 工作空间产品发布",
    "tone": ["开放", "可信"],
    "material": ["平面", "彩色几何"],
    "typography": ["宽松", "中文优先"],
    "imageLanguage": ["真实产品"],
    "motionDialect": ["自然", "弹性"],
    "density": "airy",
    "avoid": ["glass", "玻璃", "cyberpunk"]
  },
  "variationId": "product-launch",
  "runIndex": 0,
  "novelty": "high",
  "world": "auto",
  "worldPolicy": "cohesive",
  "navigation": "rail",
  "seed": "auto",
  "slides": [
    {
      "id": "opening-promise",
      "type": "hero",
      "composition": "auto",
      "content": {
        "zh-CN": {
          "eyebrow": "主题标签",
          "title": "一个明确、可记住的主张",
          "subtitle": "一句补充说明"
        }
      },
      "motion": { "recipe": "auto", "energy": 5 }
    },
    {
      "id": "final-action",
      "type": "closing",
      "composition": "auto",
      "content": {
        "zh-CN": { "title": "把结论变成下一步", "cta": "明确行动" }
      },
      "motion": { "recipe": "auto", "energy": 5 }
    }
  ]
}
```

For bilingual work set `locales` to `['zh-CN', 'en-US']` and provide the same field shape under both locales. Write each language naturally; do not mechanically translate line by line.

## Semantic contracts

| Type | Use | Core content fields per locale |
|---|---|---|
| `hero` | opening promise | `eyebrow`, `title`, `subtitle`, `body` |
| `chapter` | major reset | `number`, `eyebrow`, `title`, `subtitle` |
| `statement` | one decisive idea | `eyebrow`, `title`, `body` |
| `split` | explanation beside a visual idea | `title`, `subtitle`, `body`, `items[]` |
| `comparison` | alternatives or before/after | `title`, `columns[]` with `title`, `body`, `items[]` |
| `timeline` | dated sequence | `title`, `items[]` with `date`, `title`, `body` |
| `process` | repeatable steps | `title`, `items[]` with `title`, `body` |
| `metrics` | headline evidence | `title`, `metrics[]` with string `value`, `label`, optional `delta` |
| `chart` | quantitative relationship | conclusion title plus slide-level structured `data` |
| `matrix` | two-axis decision | `title`, `axes`, `items[]` |
| `quote` | attributed voice | `quote`, `attribution`, optional `role` |
| `gallery` | ordered collection | `title`, `subtitle`; omit unavailable media remotely |
| `case-study` | problem to result | `title`, `challenge`, `solution`, `result` |
| `roadmap` | future phases | `title`, `items[]` with `period`, `title`, `body` |
| `team` | people and roles | `title`, `members[]` with `name`, `role` |
| `closing` | decision and action | `eyebrow`, `title`, `subtitle`, `cta`, `contact` |

Use lower-case hyphenated stable slide IDs. Keep hero, chapter, statement, quote, and closing sparse. Split comparison over four points per side, timeline over seven events, process over six steps, metrics over six figures, or team over eight people.

## Composition

`type`, `artDirection`, `scene`, and `composition` are independent: content contract, registered visual strategy, environment, and structural geometry. Query `search_art_directions`; use `runIndex` 0/1/2 for three stable candidate lanes. A brand name alone must never force a generic glass template. A `statement` does not imply `kinetic-poster` or any one composition.

Prefer `composition: "auto"`; omitting it is backward-compatible and has the same behavior. The server deterministically combines seed, content length/density, visual world, page energy, media/data presence, and neighboring structures. Adjacent pages do not repeat one composition, and the selector avoids one family within three pages when compatible alternatives exist.

Pin an `xm.composition.<semantic>.<variant>` only after `search_compositions` returned that exact registered ID for the slide's semantic type. Default to `auto` when no exact structure is required. Never recall or invent an ID, and never add CSS or a second renderer. Review the resolved ID, family, and fallback in `resolve_deck_effects`; the server may downgrade an incompatible/over-capacity request only through its registered safe fallback.

Use `experienceMode: "web-story"`. Prefer `worldPolicy: "cohesive"`; use `chapters` only for deliberate changes and `kaleidoscope` only for a showreel. Let `validate_deck_spec` correct exact enum or field mistakes.

`motion.recipe` may be `auto`, an exact executable Core ID returned by `search_effects`, or an exact `xm.source.*` ID returned by `search_legacy_motifs` with `reconstruction.executable: true`. The last form selects a six-role Visual DNA candidate bank made from built-in Core effects. Prefer its `preferredSlideTypes`; the resolver executes only the scene-compatible subset and reports resolved, substituted, and omitted roles. It never retrieves or executes the historical archive.
