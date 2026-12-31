// Run after the build. Guards the per-component CSS layout of dist/esm (see #467):
//  - every `import "….css"` in a built module points at a file that exists,
//  - no emitted CSS is named `.module.css` (a consuming bundler would treat it as a CSS Module again
//    and drop the rules, because the class names are already hashed),
//  - the single-file stylesheet used by `@fhdamd/threads/styles` is still there.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "../dist");
const esm = join(root, "esm");
const problems = [];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const files = walk(esm);
let cssImports = 0;

for (const file of files) {
  if (file.endsWith(".module.css")) problems.push(`${file}: emitted as .module.css`);
  if (!file.endsWith(".js")) continue;
  for (const [, spec] of readFileSync(file, "utf8").matchAll(/^import "(\.[^"]+\.css)";/gm)) {
    cssImports += 1;
    if (!existsSync(resolve(dirname(file), spec))) problems.push(`${file}: imports missing ${spec}`);
  }
}

if (cssImports === 0) problems.push("no module imports any CSS: per-component CSS is not being injected");
if (!existsSync(join(root, "index.css"))) problems.push("dist/index.css (the `./styles` export) is missing");

if (problems.length) {
  console.error(`dist/esm check failed:\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log(`dist/esm ok: ${cssImports} CSS imports resolve, ${files.filter((f) => f.endsWith(".css")).length} CSS files`);
