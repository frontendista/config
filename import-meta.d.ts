// The presets run in Node.js, but the base tsconfig has no Node.js types.
// Declare only the Node.js API that the presets use. The package does not
// publish this file.
interface ImportMeta {
	resolve(specifier: string): string;
}
