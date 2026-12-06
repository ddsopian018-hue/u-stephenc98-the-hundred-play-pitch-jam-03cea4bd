/* ECHO SHIFT — one original game pitch in exactly four lines:
   Name, Hook, Core loop, Why replay. The replay hook is a ghost-self:
   every run, yesterday's you replays your exact last run move for move
   on a new floor layout, so the puzzle is always your own last solution
   turned against you. A named mechanism, not a shuffled deck. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH = [
  "ECHO SHIFT",
  "You work the night shift in a records office where yesterday's you is still on the clock, replaying your exact last run move for move — and the only way to win is to outsmart yourself.",
  "In the first 30 seconds you stamp one file, and your ghost-self stamps the same file at the same desk a beat behind you; you reroute the cart, hide the key, and set a trap your own route will walk into.",
  "Every night your ghost replays your last run on a new floor layout, so the puzzle is always your own best solution turned against you — beat it, and tomorrow's ghost is smarter.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
