# @chndn004/tokens

Design tokens for [@chndn004/ui](https://github.com/chndn004/ui), as plain TypeScript.

```ts
import { lightColors, darkColors, space, palette } from '@chndn004/tokens';
```

- **Primitives** (`palette`, `space`, `radii`, `fontSize`, ...) are raw values.
- **Semantic colors** (`lightColors`, `darkColors`) describe intent and are what components use.

If you use `@chndn004/ui`, you usually don't need this package directly. The same tokens are
available there as CSS variables (`--ui-color-accent-solid`).
