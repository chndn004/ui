<h1 align="center">@chandan-labs/ui</h1>

<p align="center">
  An accessible, token-driven React component library with zero-runtime styling.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@chandan-labs/ui"><img src="https://img.shields.io/npm/v/@chandan-labs/ui.svg?logo=npm" alt="npm version"/></a>
  <a href="https://github.com/chndn004/ui/actions/workflows/ci.yml"><img src="https://github.com/chndn004/ui/actions/workflows/ci.yml/badge.svg" alt="CI"/></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT license"/></a>
  <a href="https://chndn004.github.io/ui"><img src="https://img.shields.io/badge/docs-storybook-ff4785?logo=storybook&logoColor=white" alt="Storybook"/></a>
</p>

<p align="center">
  <a href="https://chndn004.github.io/ui"><b>Documentation & live examples →</b></a>
</p>

---

## Why this library

- **Accessible by default.** Every component is tested with [axe-core](https://github.com/dequelabs/axe-core)
  and keyboard interaction tests. Complex widgets build on [Radix Primitives](https://www.radix-ui.com/primitives)
  for focus management. ([ADR 0002](./docs/adr/0002-radix-primitives-for-complex-widgets.md))
- **Zero runtime CSS.** Styles are written in type-safe TypeScript with [vanilla-extract](https://vanilla-extract.style)
  and compile to one static stylesheet, so nothing is injected at render time.
  ([ADR 0001](./docs/adr/0001-zero-runtime-styling-with-vanilla-extract.md))
- **Theme with plain CSS.** Semantic tokens are exposed as stable CSS variables, so you can rebrand or
  add dark mode without a JavaScript theme provider. ([ADR 0003](./docs/adr/0003-semantic-tokens-as-stable-css-variables.md))
- **Small.** About 3 kB of JS and 2 kB of CSS, gzipped.

## Quick start

```bash
npm install @chandan-labs/ui
```

```tsx
import '@chandan-labs/ui/styles.css';
import { Button, TextField } from '@chandan-labs/ui';

export function SignUp() {
  return (
    <form>
      <TextField label="Email" type="email" required description="We never share it." />
      <Button type="submit">Create account</Button>
    </form>
  );
}
```

### Theming

The library follows the OS color scheme by default. To force a theme, set `data-theme="light" | "dark"`
on any ancestor element. To rebrand, override the tokens:

```css
:root {
  --ui-color-accent-solid: #0d9488;
  --ui-color-accent-solidHover: #0f766e;
  --ui-radii-md: 0.75rem;
}
```

## Packages

| Package                                     | Description                                               |
| ------------------------------------------- | --------------------------------------------------------- |
| [`@chandan-labs/ui`](./packages/ui)         | React components and the compiled stylesheet              |
| [`@chandan-labs/tokens`](./packages/tokens) | Design tokens as TypeScript: color, spacing, type, motion |
| [`docs`](./apps/docs)                       | Storybook documentation site (not published)              |

## Architecture

```mermaid
flowchart LR
  subgraph tokens["@chandan-labs/tokens"]
    P[Primitives<br/>palette, space, radii] --> S[Semantic tokens<br/>light / dark]
  end
  subgraph ui["@chandan-labs/ui"]
    S --> T[Theme contract<br/>--ui-* CSS variables]
    T --> R[Component recipes<br/>*.css.ts]
    R --> C[React components]
    X[Radix primitives] --> C
  end
  C --> JS[dist/index.js]
  R --> CSS[dist/styles.css]
  ui --> D[Storybook docs]
```

## Components

| Component             | Status | Notes                                                             |
| --------------------- | ------ | ----------------------------------------------------------------- |
| `Button`              | ✅     | solid / outline / ghost, accent / danger tones, loading state     |
| `TextField`           | ✅     | Label, description and error connected to the input automatically |
| `Dialog`              | ✅     | Focus trap, Escape to close, focus restoration (Radix)            |
| `Select`              | 🗓      | Planned                                                           |
| `Checkbox` / `Switch` | 🗓      | Planned                                                           |
| `Toast`               | 🗓      | Planned                                                           |
| `Tooltip`             | 🗓      | Planned                                                           |

## Development

Requires Node 24 (see `.nvmrc`) and pnpm.

```bash
pnpm install
pnpm storybook     # docs at http://localhost:6006
pnpm test          # Vitest + Testing Library + axe
pnpm build         # all packages, via Turborepo
pnpm lint && pnpm typecheck
```

| Tooling  | Choice                                                             |
| -------- | ------------------------------------------------------------------ |
| Monorepo | pnpm workspaces + Turborepo                                        |
| Build    | Vite library mode, `tsc` for declarations                          |
| Testing  | Vitest, Testing Library, axe-core                                  |
| Docs     | Storybook with the a11y and theme addons, deployed to GitHub Pages |
| Releases | Changesets, published to npm with provenance from CI               |
| Lint     | ESLint 9 + typescript-eslint, jsx-a11y; TypeScript 6.0 (strict)    |

> ESLint 9 and TypeScript 6.0 are pinned on purpose. At the time of writing, `eslint-plugin-react` and
> `eslint-plugin-jsx-a11y` don't support ESLint 10, and `typescript-eslint` doesn't support TypeScript 7.

### Releasing

1. Add a changeset to your PR: `pnpm changeset`.
2. When the PR merges, CI opens a **Version Packages** PR with version bumps and changelogs.
3. Merging that PR publishes to npm using [trusted publishing](https://docs.npmjs.com/trusted-publishers)
   (OIDC). No npm token is stored in the repo.

## License

[MIT](./LICENSE) © Chandan Chatterjee
