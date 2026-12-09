import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const src = fileURLToPath(new URL("../src/", import.meta.url));

/** Lets the FAQ check import project modules that use the @/* alias. */
export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    const base = path.join(src, specifier.slice(2));
    const hit = [base, `${base}.ts`, `${base}.tsx`, `${base}.json`, path.join(base, "index.ts")].find((file) =>
      existsSync(file),
    );
    if (!hit) throw new Error(`Cannot resolve ${specifier}`);
    return nextResolve(pathToFileURL(hit).href, context);
  }
  return nextResolve(specifier, context);
}
