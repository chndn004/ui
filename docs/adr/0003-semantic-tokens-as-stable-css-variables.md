# 3. Semantic tokens as stable CSS variables

- **Status:** Accepted
- **Date:** 2026-12-15

## Context

Teams adopting a design system need to rebrand it and support dark mode without forking components.
If components refer to raw colors, every theme change touches component code. If CSS variable names
are generated hashes, consumers can't override them from their own CSS.

## Decision

Tokens are split into two layers in `@chandan-labs/tokens`:

1. **Primitives:** raw values with no meaning (`palette.brand[600]`, `space[4]`).
2. **Semantic tokens:** intent (`color.accent.solid`, `color.fg.muted`). Light and dark themes are
   two sets of semantic values.

Components only use semantic tokens. The theme contract maps tokens to readable, stable CSS
variable names (`--ui-color-accent-solid`). Themes are applied by:

- `:root` (light, default),
- `prefers-color-scheme: dark` unless `data-theme="light"` is set,
- `[data-theme="dark"]` on any ancestor, which also allows a dark section inside a light page.

## Consequences

- Rebranding is a few lines of plain CSS. It doesn't need a JavaScript theme provider or re-render.
- CSS variable names are public API. Renaming a token is a breaking change and needs a major version.
- Tokens are also published as plain TypeScript, so other tools (charts, email templates, native
  apps) can use the same values.
