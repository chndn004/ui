# @chandan-labs/tokens

Design tokens for [@chandan-labs/ui](https://github.com/chndn004/ui), as plain TypeScript.

```ts
import { lightColors, darkColors, space, palette } from '@chandan-labs/tokens';
```

- **Primitives** (`palette`, `space`, `radii`, `fontSize`, ...) are raw values.
- **Semantic colors** (`lightColors`, `darkColors`) describe intent and are what components use.

If you use `@chandan-labs/ui`, you usually don't need this package directly. The same tokens are
available there as CSS variables (`--ui-color-accent-solid`).
