# AGENTS.md

This repository contains shared oxlint, oxfmt, and tsconfig presets. Other projects install it from GitHub and pin a commit of `main` (`github:frontendista/config#<commit>`). Read `README.md` first.

## Tools

- Use pnpm. Do not use npm, yarn, or bun.
- Format: `pnpm format` (oxfmt).
- Lint: `pnpm lint` (oxlint). Warnings also fail.
- Type-check: `pnpm typecheck` (tsc). It checks the `.js` presets against the oxlint and oxfmt types.

## Code quality

- After every change, run `pnpm format`, `pnpm lint`, and `pnpm typecheck`. All must pass with no errors and no warnings.
- Write the presets as `.js` files with `// @ts-check` and a JSDoc type. Do not write them in TypeScript: Node.js does not strip types from files in `node_modules`.
- Each preset has a `.d.ts` file, an entry in `exports` in `package.json`, and a row in the table in `README.md`. Keep them in sync.
- Put only rules that apply to all projects in the presets. Rules that depend on the folders or libraries of one project stay in that project.
- A change to a preset changes each project when it pins the new commit. Tell the user about each rule that can make the lint of a project fail.

## Dependencies

- Obey the supply-chain policy in `pnpm-workspace.yaml`. Do not add exceptions to it without approval from the user.
