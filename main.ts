// The Cat Is Selling Copies for Tuna
// One scene: the doorbell camera caught the dog taking the left shoe.
// Canonical field motifs (shoe, cheese) executed with a distinguishing
// close: the cat is monetising the footage, so deleting it is urgent.
import { mkdirSync, writeFileSync } from "node:fs";

const evidence = "The doorbell camera saw me take your left shoe.";
const ransom = "Bring 3 cheese cubes, I'll delete it";
const close = "the cat is selling copies for tuna.";
const line = `${evidence} ${ransom} — ${close}`;

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length ${line.length} outside 1-160 gate`);
}

// Deterministic: no clock, randomness, network, or input. The "3" is the
// ransom machine; without the cat's tuna sales the close would be an echo.
const outputPath = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
