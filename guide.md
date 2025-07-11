## SETUP BUN TSCONFIG

```javascript
{
"compilerOptions": {
// Environment setup & latest features
"lib": ["ESNext"],
"target": "ESNext",
"module": "Preserve",
"moduleDetection": "force",
"jsx": "react-jsx",
"allowJs": true,

    // Bundler mode
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "noEmit": true,

    // Best practices
    "strict": true,
    "skipLibCheck": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,

    // Some stricter flags (disabled by default)
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noPropertyAccessFromIndexSignature": false,

    "paths": {
      "@/shared/*": ["./shared/*"],
      "@/*": ["./server/*"]
    }

}
}
```

## SETUP PRETTIER

```sh
bun add --dev prettier @ianvs/prettier-plugin-sort-imports
```

**add into package.json:**

```json
{
  "scripts": {
    "format:write": "prettier --write .",
    "format:check": "prettier --check ."
  }
}
```

**prettier.config.js**

```javascript
/** @type {import("prettier").Config} */
module.exports = {
  importOrder: [
    "^(react/(._)$)|^(react$)",
    "^(hono/(._)$)|^(hono$)",
    "^(drizzle-orm/(._)$)|^(drizzle-orm$)",
    "^(@tanstack/react-router/(._)$)|^(@tanstack/react-router$)",
    "^(@tanstack/(._)$)|^(@tanstack$)",
    "",
    "<THIRD_PARTY_MODULES>",
    "",
    "^types$",
    "^@/shared/(._)$",
    "^@/lib/(.*)$",
    "^@/hooks/(._)$",
    "^@/components/ui/(._)$",
    "^@/components/(.*)$",
    "",
    "^[./]",
  ],
  importOrderParserPlugins: ["typescript", "jsx", "decorators-legacy"],
  plugins: ["@ianvs/prettier-plugin-sort-imports"],
};
```

**.prettierignore**
build
dist
node_modules
routeTree.gen.ts

## SETUP ESLINT

```sh
bun create @eslint/config@latest
```

```sh
bun add --dev @eslint/compat eslint-config-prettier eslint-plugin-drizzle
```

**eslint.config.mjs**

```mjs
...
import drizzlePlugin from "eslint-plugin-drizzle";
import eslintPrettierConfig from "eslint-plugin-prettier-config";
import { fixupPluginRules } from "@eslint/compat";

export default defineConfig([
  ...,
  eslintPrettierConfig,
  {
    plugin: {
      drizzle: fixupPluginRules(drizzlePlugin),
    },
  },
]);

```

**.gitignore**
[Node.gitignore](https://github.com/github/gitignore/blob/main/Node.gitignore)


## SETUP POSTGRES

### SETUP DOCKER