// One sentence that makes a stranger smile — entry program (Node 22, standard library only).
// Writes the one entry text (104 of at most 280 characters) to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const entry = "Somewhere, a dog you've never met just did something ridiculous, and the world is briefly better for it.";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n');
console.log(entry);
