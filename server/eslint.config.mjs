import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";
import drizzlePlugin from "eslint-plugin-drizzle";
import eslintPrettierConfig from "eslint-plugin-prettier-config";
import { fixupPluginRules } from "@eslint/compat";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    languageOptions: { globals: globals.browser },
  },
  tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  eslintPrettierConfig,
  {
    plugin: {
      drizzle: fixupPluginRules(drizzlePlugin),
    },
  },
]);
