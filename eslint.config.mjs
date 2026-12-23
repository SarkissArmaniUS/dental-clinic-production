import { FlatCompat } from "@eslint/eslintrc";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

export default [
  {
    ignores: [".next/**", ".open-next/**", ".wrangler/**", "node_modules/**", "public/**", "playwright-report/**", "test-results/**", "coverage/**", "next-env.d.ts", "worker-configuration.d.ts"],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
];
