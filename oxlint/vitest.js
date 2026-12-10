// @ts-check
// oxlint preset for projects with Vitest tests. Use it after the base preset.

/** @type {import("oxlint").OxlintConfig} */
const config = {
	plugins: ["vitest"],
	rules: {
		"vitest/no-identical-title": "error",
		// Import `describe`, `it`, and `expect` from "vitest". Do not use globals.
		"vitest/prefer-importing-vitest-globals": "error",
	},
};

export default config;
