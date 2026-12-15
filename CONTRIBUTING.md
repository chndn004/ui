# Contributing

Thanks for helping out! This guide covers how to add or change a component.

## Setup

```bash
pnpm install
pnpm storybook
```

## Adding a component

Each component lives in `packages/ui/src/components/<Name>/`:

```
Button/
├── Button.tsx          # component; props declared explicitly with JSDoc
├── Button.css.ts       # vanilla-extract styles, semantic tokens only
├── Button.test.tsx     # behavior, keyboard and axe tests
├── Button.stories.tsx  # Storybook stories (also used for visual review)
└── index.ts            # public exports
```

Then export it from `packages/ui/src/index.ts`.

### Checklist

- [ ] Uses semantic tokens (`vars.color.*`) only, never raw colors or primitives
- [ ] Works with keyboard only, with a visible focus ring
- [ ] Has a test that runs `expectNoA11yViolations`
- [ ] Forwards `ref` and `className`, and spreads remaining props onto the root element
- [ ] Respects `prefers-reduced-motion` for any animation
- [ ] Includes stories for each variant and state, checked in both light and dark themes
- [ ] Includes a changeset (`pnpm changeset`)

## Architectural changes

Changes to styling, theming, or the public API shape need an ADR in [`docs/adr`](./docs/adr).
