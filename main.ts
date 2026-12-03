import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Kimchi cheddar: fried kimchi turns sweet, sharp cheddar melts over a
// golden base, and the eggs leave the heat glossy so carryover finishes them.
const entry = `KIMCHI CHEDDAR OMELETTE — spicy, tangy, melty.
Need: 3 eggs, 60g kimchi, 40g sharp cheddar grated, 10g butter, 1 tsp kimchi juice, 1 scallion sliced, 1/8 tsp fine salt.
1. Whisk eggs with salt and kimchi juice; rest 5 min (salted eggs cook up tender, never rubbery).
2. Chop kimchi, squeeze dry in a sieve. 20cm pan, medium-high heat: fry it in 5g butter 2 min until edges caramelise; tip onto a plate.
3. Same pan, medium heat, remaining 5g butter: pour in eggs, stir 15 sec, tilt to fill gaps.
4. Scatter kimchi and cheddar; cook 45 sec until base golden, top glossy.
5. Fold, rest 30 sec, top with scallion.
Variations: A) Add 50g spam cubes fried with the kimchi. B) Swap cheddar for mozzarella and add a gochujang mayo drizzle.
Tips: 1) Dry kimchi fries, wet kimchi steams — squeeze it like you mean it. 2) Fry the kimchi first — raw tastes harsh, fried turns sweet. 3) Off the heat while glossy; carryover heat finishes it, rubbery means overcooked.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
