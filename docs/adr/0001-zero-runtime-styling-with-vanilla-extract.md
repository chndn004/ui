# 1. Zero-runtime styling with vanilla-extract

- **Status:** Accepted
- **Date:** 2026-12-15

## Context

A component library's styling approach is the hardest decision to reverse, because every consumer
inherits it. The options considered:

| Option                                 | Runtime cost                                 | Type safety    | Consumer setup                                    |
| -------------------------------------- | -------------------------------------------- | -------------- | ------------------------------------------------- |
| CSS-in-JS (styled-components, Emotion) | Styles injected at render; hurts INP and SSR | Good           | None                                              |
| Tailwind                               | None                                         | Weak (strings) | Consumers need Tailwind and must scan the library |
| CSS Modules                            | None                                         | None           | None                                              |
| **vanilla-extract**                    | **None**                                     | **Strong**     | **None** (import one CSS file)                    |

## Decision

Use vanilla-extract. Styles are authored in TypeScript (`*.css.ts`), compiled to a static
stylesheet at build time, and shipped as `@chandan-labs/ui/styles.css`.

Variants use `@vanilla-extract/recipes`. Tones (accent, danger) set component-scoped CSS variables
that variants read, so adding a tone is one entry rather than a new style for every
variant × tone pair.

## Consequences

- No style injection at runtime and no extra JavaScript to compute styles.
- Token references are type-checked: `vars.color.accent.solid` fails to compile if the token is renamed.
- Consumers import one CSS file. They don't need a build plugin.
- Contributors need the vanilla-extract plugin in every tool that compiles source (Vite, Vitest,
  Storybook). This is configured once per tool.
- The recipe's inferred types are not exported, so published types don't depend on vanilla-extract.
  Component props are declared explicitly and passed to the recipe so the compiler keeps them in sync.
