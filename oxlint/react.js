// @ts-check
// oxlint preset for React apps in the browser. Use it after the base preset.

/** @type {import("oxlint").OxlintConfig} */
const config = {
	// The "react" plugin also contains the React Hooks rules and the React
	// Compiler rules. The correctness rules (for example, "react/exhaustive-deps",
	// "react/jsx-key", and "react/purity") are on through the category of the
	// base preset.
	plugins: ["react", "jsx-a11y"],
	rules: {
		// These rules are in other categories.
		"react/rules-of-hooks": "error",
		"react/no-danger": "error",
		"react/jsx-no-script-url": "error",
		"react/jsx-no-target-blank": "error",
		"react/no-unknown-property": "error",
		"react/self-closing-comp": "warn",
		// Each component sets `displayName` explicitly (the variable name is not
		// enough), for example `Card.displayName = displayName(Card)`.
		// With TanStack Router, turn this rule off in `src/routes/**`: the code
		// splitter moves the route component to another chunk, but not the
		// `displayName` statement, so the page fails.
		"react/display-name": ["error", { ignoreTranspilerName: true }],
		// The automatic JSX runtime (`"jsx": "react-jsx"`) does not need React
		// in scope.
		"react/react-in-jsx-scope": "off",
	},
	env: {
		browser: true,
	},
};

export default config;
