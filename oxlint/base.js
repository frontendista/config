// @ts-check
// Base oxlint preset for all TypeScript projects. Use it first in `extends`.
// It is plain JavaScript because Node.js does not strip types from files in
// node_modules, and oxlint loads `oxlint.config.ts` with a native `import`.

/** @type {import("oxlint").OxlintConfig} */
const config = {
	plugins: ["typescript", "unicorn", "oxc", "import"],
	// ESLint Stylistic rules for the code layout that oxfmt does not enforce.
	// oxlint resolves a package name in `jsPlugins` from the `oxlint.config.ts`
	// of the project, which cannot import the dependencies of this package
	// (pnpm). So resolve the plugin from this file.
	jsPlugins: [import.meta.resolve("@stylistic/eslint-plugin")],
	categories: {
		correctness: "error",
		suspicious: "warn",
	},
	options: {
		// Warnings also fail the lint: no errors and no warnings.
		denyWarnings: true,
		// Rules that need type information (for example,
		// "no-floating-promises"). Needs the `oxlint-tsgolint` package.
		typeAware: true,
		// Fail on `oxlint-disable` comments that do not disable anything.
		reportUnusedDisableDirectives: "error",
	},
	rules: {
		// No `any`, and no comments that turn off type errors.
		"typescript/no-explicit-any": "error",
		"typescript/ban-ts-comment": [
			"error",
			{
				"ts-expect-error": true,
				"ts-ignore": true,
				"ts-nocheck": true,
				"ts-check": false,
			},
		],
		eqeqeq: "error",
		// `console.warn` and `console.error` are allowed for real problems.
		"no-console": ["error", { allow: ["warn", "error"] }],
		// Type-aware promise rules: each promise is awaited, returned, or marked
		// with `void`, and is not used where a non-promise value is expected.
		"typescript/no-floating-promises": "error",
		"typescript/no-misused-promises": "error",
		"typescript/await-thenable": "error",
		// Import with a path alias (for example `$/`), not with `../`.
		"import/no-relative-parent-imports": "error",
		"import/no-cycle": "error",
		// No side-effect imports (`import "x"`), but CSS files are allowed:
		// bundlers such as Vite load CSS with `import "./styles.css"`.
		"import/no-unassigned-import": ["warn", { allow: ["**/*.css"] }],
		// No barrel files. A threshold of 0 reports every `export * from`
		// statement. Named re-exports (`export { x } from`) are not detected.
		"oxc/no-barrel-file": ["error", { threshold: 0 }],
		// Object literals: one property per line. A one-line object can have only
		// one property. oxfmt keeps an object expanded when a line break follows
		// `{` ("objectWrap": "preserve"). Other brackets are left to oxfmt.
		"@stylistic/list-style": [
			"error",
			{
				overrides: {
					"()": "off",
					"[]": "off",
					"{}": "off",
					"<>": "off",
					ObjectExpression: {
						singleLine: {
							spacing: "always",
							maxItems: 1,
						},
					},
				},
			},
		],
	},
	env: {
		builtin: true,
	},
};

export default config;
