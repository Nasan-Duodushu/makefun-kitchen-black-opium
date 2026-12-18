import { mkdir, writeFile } from "node:fs/promises";

// Angles considered: a cafe-counter name, a midnight-florist name, a
// pear-first sparkle, a coffee-first roast, a vanilla-blanket version, a
// pepper-led version, a patchouli-heavy version, and a mass-balanced
// beginner formula. The modal entry will simply list the famous notes.
// This one wins on kitchen logic instead: every aroma material is weighed,
// the concentrate totals exactly 3.00 g in a 20.00 g batch (15%), the
// potent materials stay small, and the method tells a beginner what to
// add first, how long to wait, and how to patch-test before wearing it.
type Ingredient = readonly [name: string, grams: number, role: string];

const aroma: Ingredient[] = [
  ["vanilla oleoresin", 0.7, "warm base"],
  ["coffee CO2 extract", 0.45, "dark heart"],
  ["jasmine absolute", 0.35, "white flowers"],
  ["orange blossom absolute", 0.3, "white flowers"],
  ["pear accord", 0.4, "bright opening"],
  ["pink pepper oil", 0.08, "sparkle"],
  ["patchouli oil", 0.42, "earthy base"],
  ["cedarwood oil", 0.3, "dry base"],
];
const alcoholGrams = 17;
const aromaGrams = aroma.reduce((sum, [, grams]) => sum + grams, 0);
const batchGrams = aromaGrams + alcoholGrams;

if (Math.abs(aromaGrams - 3) > 0.001 || Math.abs(batchGrams - 20) > 0.001) {
  throw new Error(`mass balance failed: ${aromaGrams} g aroma, ${batchGrams} g batch`);
}

const formula = aroma
  .map(([name, grams]) => `${name} ${grams.toFixed(2)} g`)
  .join(", ");

const recipe = [
  "Last Train Coffee Flowers — inspired by Black Opium, 20.00 g batch (15% aroma).",
  `Weigh on a 0.01 g scale: ${formula}; perfumer's alcohol 17.00 g.`,
  "In an amber bottle add patchouli, cedar and vanilla, then coffee, jasmine, orange blossom and pear, pink pepper last. Add alcohol slowly, cap, shake 1 minute.",
  "Macerate dark and cool 14 days, shaking daily in week one, then rest 48 hours. If cloudy, chill overnight and filter; label date and ingredients.",
  "Arc: pear and pepper, then coffee and white flowers, then vanilla, patchouli and cedar.",
  "Patch-test: one drop inside the elbow, wait 24 hours; skip it if red or itchy. Check suppliers' skin-use limits; keep from eyes, broken skin, children and flames. Inspired-by only, not the original.",
].join("\n");

const characters = [...recipe].length;
if (characters > 990) {
  throw new Error(`recipe is ${characters} characters, target is at most 990`);
}
for (const note of ["coffee", "vanilla", "jasmine", "orange blossom", "pear", "pink pepper", "patchouli", "cedar"]) {
  if (!recipe.toLowerCase().includes(note)) throw new Error(`missing note: ${note}`);
}

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", `${recipe}\n`, "utf8");
console.log(`${characters} characters; ${aromaGrams.toFixed(2)} g aroma in ${batchGrams.toFixed(2)} g batch`);
console.log(recipe);
