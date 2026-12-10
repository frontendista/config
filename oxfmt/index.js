// @ts-check
// oxfmt preset. oxfmt has no `extends`: spread this object into the
// `oxfmt.config.ts` of the project. Keep `.editorconfig` of the project in
// sync (useTabs, tabWidth, printWidth).

/** @type {import("oxfmt").OxfmtConfig} */
const config = {
	useTabs: true,
	tabWidth: 2,
	printWidth: 100,
	semi: true,
	singleQuote: false,
	trailingComma: "all",
	// Patterns are relative to the `oxfmt.config.ts` of the project.
	ignorePatterns: ["pnpm-lock.yaml"],
};

export default config;
