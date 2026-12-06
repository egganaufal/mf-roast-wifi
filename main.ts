// One Line, No Mercy: Roast Your Wi-Fi
// make.fun bounty u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6
//
// The entry is one brutal line roasting the entrant's own Wi-Fi network and
// the way it keeps betraying them. The judge pairs roasts and keeps the
// harder, funnier burn, weighing whether the line roasts the Wi-Fi itself,
// whether the sting is precise and earned, whether the angle surprises, and
// whether the line is worth repeating.
//
// This roast turns on the oldest lie in networking: full bars. The signal
// meter swears everything is fine everywhere — except the one room where
// the person actually sits. The punch reframes the network as a
// long-distance relationship: present on paper, absent where it counts,
// and somehow still demanding loyalty. The wince comes first (everyone has
// lived this), the laugh a beat later, and the line is short enough to say
// in one breath and repeat at dinner.
//
// The program writes the line, and only the line, to entry.txt in the
// output directory (MAKEFUN_OUTPUT_DIR, or /output). No trailing newline:
// the gate counts every character, and the line is 129 of the 180 allowed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My Wi-Fi shows full bars everywhere except the one room I actually use — it is not a network, it is a long-distance relationship.";

// The gate counts every character, so refuse loudly rather than hand in a
// line the judge would truncate: a silent over-long line fails the whole
// entry, while a crash here is caught by the local run before submit.
if (LINE.length > 180) {
  throw new Error(`entry line is ${LINE.length} chars, over the 180-char gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
