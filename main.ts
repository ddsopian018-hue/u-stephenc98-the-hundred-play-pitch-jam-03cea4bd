/* TOLLKEEPER — one original game pitch in exactly four lines:
   Name, Hook, Core loop, Why replay. The replay hook is a shuffled
   60-traveler deck, so every run deals the town's cast in a new order. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH = [
  "TOLLKEEPER",
  "You run the only bridge into town, and every traveler pays in a secret — the only currency that rebuilds, bribes, or betrays.",
  "In the first 30 seconds you wave a nervous smuggler through, pocket his secret, and spend it on the spot: raise the toll, lower the drawbridge, or blackmail the tax inspector queuing behind him.",
  "Every run shuffles the 60-traveler deck — the runaway queen, the blackmailer, the tax inspector — so they arrive in a new order, your town ends up a different place, and yesterday's perfect toll is today's ruin.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
