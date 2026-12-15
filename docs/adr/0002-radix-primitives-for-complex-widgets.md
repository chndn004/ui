# 2. Radix primitives for complex widgets

- **Status:** Accepted
- **Date:** 2026-12-15

## Context

Widgets like dialogs, menus, and popovers need focus trapping, focus restoration, scroll locking,
Escape handling, `aria-*` wiring, and portal management. These are easy to get subtly wrong and
expensive to test across browsers and screen readers.

## Decision

Build complex interactive components on unstyled [Radix Primitives](https://www.radix-ui.com/primitives).
Simple components (Button, TextField) are written from scratch on native elements.

Each Radix-based component:

- re-exports the Radix parts it doesn't need to change (`Dialog`, `DialogTrigger`, `DialogClose`),
- wraps the parts that need styling or defaults (`DialogContent` adds the portal, overlay and a
  close button),
- keeps Radix's composition API (`asChild`) so consumers can use their own trigger elements.

Radix packages are runtime `dependencies` and are kept external in the build, so apps that already
use Radix don't bundle it twice.

## Consequences

- Accessibility behavior is inherited from a well-tested library instead of reimplemented.
- Each widget adds a small Radix dependency. Each package is imported separately, so unused widgets
  cost nothing.
- Radix adds `"use client"` directives that are dropped when bundling. Supporting React Server
  Components needs a follow-up: preserve directives per module, or mark client entry points.
