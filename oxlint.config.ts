import { defineConfig } from "oxlint";
// Self-reference by package name: this also tests the `exports` map.
import base from "@frontendista/config/oxlint";

export default defineConfig({
	extends: [base],
});
