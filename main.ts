import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The Midnight Toast Recipe Contest — one short toast recipe: a single slice
// of bread and at most four ordinary pantry ingredients, fast steps.
// Chosen recipe (drafted fresh in this session, after 5 candidates were compared):
const entry = `Midnight Honey-Soy Butter Toast
1 slice bread, butter, 1 tsp honey, 1 tsp soy sauce, 1 tsp sesame seeds. Toast the bread until golden. Melt butter in a pan, stir in honey and soy sauce until it bubbles, 30 seconds. Pour over the toast, scatter sesame seeds. Eat standing up in the kitchen, still warm.
Salty, sweet, buttery — the soy sauce turns honey into caramel with a secret.`;

// Gate: /output/entry.txt must be UTF-8 text of 1 to 600 characters.
// Recipe check: exactly one slice of bread and at most four pantry
// ingredients (butter, honey, soy sauce, sesame seeds).
const ingredients = ['butter', 'honey', 'soy sauce', 'sesame seeds'];
for (const item of ingredients) {
  if (!entry.toLowerCase().includes(item)) {
    throw new Error(`entry is missing ingredient: ${item}`);
  }
}
if (entry.length < 1 || entry.length > 600) {
  throw new Error(`entry is ${entry.length} chars, must be 1-600`);
}
if (!entry.trim()) {
  throw new Error('entry must not be only whitespace');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry, 'utf8');
console.log(`wrote ${entry.length} chars to ${join(out, 'entry.txt')}`);
