// After `next build`: the static export writes route prefetch data as
//   about/__next.about/__PAGE__.txt
// but the browser requests
//   about/__next.about.__PAGE__.txt
// Copy each nested file to the dotted name so plain static hosts serve it
// (otherwise every page logs harmless 404s while prefetching links).
import { readdirSync, statSync, copyFileSync } from "node:fs";
import { join } from "node:path";

const root = "out";
let copied = 0;

function flatten(dir, prefix, base) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const dotted = `${prefix}.${name}`;
    if (statSync(p).isDirectory()) flatten(p, dotted, base);
    else {
      copyFileSync(p, join(base, dotted));
      copied++;
    }
  }
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) flatten(p, name, dir);
    else walk(p);
  }
}

walk(root);
console.log(`flatten-prefetch: copied ${copied} file(s)`);
