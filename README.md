# Frontendista config

Shared, opinionated configuration for Frontendista projects:

- [oxlint](https://oxc.rs/docs/guide/usage/linter) presets (base, React, Vitest)
- [oxfmt](https://oxc.rs/docs/guide/usage/formatter) preset
- `tsconfig.json` presets (base, React)

The package is not on npm. Projects install it from this GitHub repository. It has no build step: the presets are plain `.js` and `.json` files with `.d.ts` types.

## What the package exports

| Import                                     | File                  | What it is                                                                                                                                         |
| ------------------------------------------ | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@frontendista/config/oxlint`              | `oxlint/base.js`      | Base lint preset: TypeScript, unicorn, oxc, import, and ESLint Stylistic rules (one object property per line). Type-aware. Warnings fail the lint. |
| `@frontendista/config/oxlint/react`        | `oxlint/react.js`     | React and jsx-a11y rules, browser globals. Use it after the base preset.                                                                           |
| `@frontendista/config/oxlint/vitest`       | `oxlint/vitest.js`    | Vitest rules. Use it after the base preset.                                                                                                        |
| `@frontendista/config/oxfmt`               | `oxfmt/index.js`      | Format preset: tabs, width 100, double quotes, semicolons, trailing commas.                                                                        |
| `@frontendista/config/tsconfig/base.json`  | `tsconfig/base.json`  | Strict compiler options for bundler mode (`noEmit`). No DOM types.                                                                                 |
| `@frontendista/config/tsconfig/react.json` | `tsconfig/react.json` | The base options, DOM types, and `"jsx": "react-jsx"`.                                                                                             |

## Use it in a project

1. Install the package and the tools:

   ```sh
   pnpm add -D github:frontendista/config#<commit>
   pnpm add -D oxlint oxlint-tsgolint oxfmt
   ```

   `oxlint`, `oxlint-tsgolint`, and `oxfmt` are optional peer dependencies. Install only the tools that the project uses. The base oxlint preset is type-aware, so it needs `oxlint-tsgolint` (or `tsrs`).

   Pin the full commit hash of `main` in `package.json`, as the Frontendista projects do. To get newer presets, change the hash to a newer commit of `main`, then run `pnpm install`.

2. Make `oxlint.config.ts`. `extends` merges the presets from the first to the last. Put the rules of the project in the same file:

   ```ts
   import { defineConfig } from "oxlint";
   import base from "@frontendista/config/oxlint";
   import react from "@frontendista/config/oxlint/react";
   import vitest from "@frontendista/config/oxlint/vitest";

   export default defineConfig({
   	extends: [base, react, vitest],
   	// oxlint does not take `env` from the presets in `extends` (checked with
   	// oxlint 1.97). Set it again, or the browser globals of the React preset
   	// are not defined.
   	env: {
   		...base.env,
   		...react.env,
   	},
   	ignorePatterns: ["src/routeTree.gen.ts"],
   });
   ```

3. Make `oxfmt.config.ts`. oxfmt has no `extends`, so spread the preset:

   ```ts
   import { defineConfig } from "oxfmt";
   import config from "@frontendista/config/oxfmt";

   export default defineConfig({
   	...config,
   	ignorePatterns: [...(config.ignorePatterns ?? []), "src/routeTree.gen.ts"],
   });
   ```

4. Extend the tsconfig preset in `tsconfig.json`. Keep `include`, `types`, and `paths` in the project: TypeScript resolves these paths relative to the file that sets them.

   ```json
   {
   	"extends": "@frontendista/config/tsconfig/react.json",
   	"include": ["**/*.ts", "**/*.tsx"],
   	"compilerOptions": {
   		"types": ["vite/client"],
   		"paths": { "$/*": ["./src/*"] }
   	}
   }
   ```

5. Optional: copy `.editorconfig` from this repository. Keep it in sync with the oxfmt preset.

### Rules that stay in the project

These rules depend on the structure of the project, so the presets do not have them:

- `no-restricted-imports` (for example, import boundaries between features and routes)
- `vitest/consistent-test-filename` (the test file names)
- `overrides` for folders (for example, `scripts/**` with `env.node` and `no-console` off)

The React preset requires `displayName` on each component (`react/display-name` with `ignoreTranspilerName`). With TanStack Router, turn it off for the routes, because the code splitter does not move the `displayName` statement with the route component:

```ts
overrides: [{ files: ["src/routes/**"], rules: { "react/display-name": "off" } }],
```

## Develop

Use the Node.js and pnpm versions in `mise.toml`.

```sh
pnpm install
pnpm format       # oxfmt
pnpm lint         # oxlint with the base preset of this repository
pnpm typecheck    # checks the presets against the oxlint and oxfmt types
```

This repository uses its own presets (`oxlint.config.ts` and `oxfmt.config.ts` import them by package name). This also tests the `exports` map in `package.json`.

When you add a preset, add the `.js` file, a `.d.ts` file, an entry in `exports`, and a row in the table above.

The presets are `.js` files, not `.ts` files: Node.js does not strip types from files in `node_modules`, and oxlint and oxfmt load `oxlint.config.ts` and `oxfmt.config.ts` with a native `import`.
