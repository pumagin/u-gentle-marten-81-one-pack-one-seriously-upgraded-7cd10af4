// One Pack, One Seriously Upgraded Bowl
// make.fun competition: u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4
// Writes the complete upgraded recipe for ONE pack of instant noodles to
// <output-dir>/entry.txt (output dir from MAKEFUN_OUTPUT_DIR, else /output).
// The gate requires UTF-8 text of 1-1000 characters, not only whitespace,
// so the program validates the recipe length itself and refuses to write
// anything outside the gate instead of silently producing an invalid entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `PEANUT-CHILLI CRUNCH NOODLES.
Base: 1 pack instant noodles (use its seasoning sachet), 500 ml water.
Broth boost: 1 tbsp smooth peanut butter, 1 tsp gochujang, 1 tsp soy sauce, 1 tsp lime juice.
Protein: 1 egg. Veg: 1 spring onion, sliced; 30 g frozen peas.
Toppings: 1 tsp chilli oil, 1 tsp sesame seeds.
1. Boil 500 ml water on high; whisk in seasoning sachet, peanut butter and gochujang until smooth, 1 min.
2. Add noodles; cook 2 min on medium-high, stirring to loosen.
3. Stir in peas, crack in egg, cover, cook 2 min on low until white sets, yolk runny.
4. Off heat, stir in soy sauce and lime juice. Rest 1 min; bowl it.
5. Top with spring onion, chilli oil, sesame.
Variations: (1) Swap peanut butter for tahini + lemon juice. (2) Swap egg for 80 g firm tofu, fried 2 min a side.
Tips: (1) Whisk peanut butter into hot broth before noodles go in, or it clumps. (2) Add lime last, off the heat, so the broth stays bright. (3) Eat at once in a warm bowl, before noodles go soggy.`;

function main(): void {
  const text = RECIPE.trim();
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`recipe must be 1-1000 characters, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("recipe must not be only whitespace");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text + "\n", "utf8");
  // Self-check: read the file back and confirm what the grader will see.
  const written = readFileSync(outPath, "utf8");
  if (written.trim() !== text) {
    throw new Error("written entry.txt does not match the recipe");
  }
  console.log(`wrote ${outPath} (${text.length} characters)`);
}

main();
