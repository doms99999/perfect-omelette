import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Revision entry: kimchi cheddar, spicy, tangy, molten. Kimchi is squeezed
// dry and fried until caramelised, eggs rest then cook on medium-low heat
// to soft curds with a golden base and glossy top, and the fold finishes
// by carryover heat so the omelette stays tender, never rubbery. Served
// over steamed rice, with quantified spam and gochujang-mayo variations.
const entry = `KIMCHI CHEDDAR OMELETTE — spicy, tangy, molten.
Need: 3 large eggs (150g), 60g kimchi squeezed dry, 40g sharp cheddar grated, 10g butter, 1 tsp kimchi juice, 1 scallion sliced, 1/8 tsp salt.
1. Whisk eggs with salt and kimchi juice 20 sec; rest 5 min — rested eggs cook tender, never rubbery.
2. 20cm pan, medium-high heat: fry chopped kimchi in 5g butter 2 min until edges caramelise sweetly; tip out.
3. Same pan, medium-low heat, 5g butter foaming: pour in eggs, stir 15 sec to soft curds, tilt to fill gaps.
4. Scatter kimchi and cheddar; cook 50 sec until base golden, top glossy.
5. Fold, rest 30 sec, top with scallion; serve over 150g steamed rice.
Variations: A) Fry 50g spam cubes with kimchi until crisp. B) Swap cheddar for mozzarella, drizzle gochujang mayo (1 tbsp mayo + 1 tsp gochujang), add 1 tsp toasted sesame.
Tips: 1) Squeeze kimchi dry: wet steams, dry fries sweet. 2) Fry kimchi first — raw is harsh, fried is caramel. 3) Fold while glossy; carryover heat finishes it.`;

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
