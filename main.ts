// Wi-Fi Password Punchline Sprint — entry program (Node 22, stdlib only).
// Writes one single-line joke about a Wi-Fi password to /output/entry.txt.
// Deterministic: no network, no clock, no randomness, no environment reads.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 140;

const JOKE =
  "The Wi-Fi password is taped under the router, so the only hacker who broke in was my landlord's toddler, and she changed it to 'daddy123'.";

const OUT = "/output/entry.txt";

if (JOKE.length < 1 || JOKE.length > MAX_CHARS) {
  throw new Error(`joke is ${JOKE.length} chars, must be 1-${MAX_CHARS}`);
}
if (JOKE.trim().length === 0) {
  throw new Error("joke must not be only whitespace");
}
if (JOKE.includes("\n")) {
  throw new Error("joke must be a single line");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JOKE, "utf8");

// Read-back verify: the file on disk must be byte-identical to the joke,
// with no trailing newline and the exact expected length.
const back = readFileSync(OUT, "utf8");
if (back !== JOKE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from joke");
}
if (back.length !== JOKE.length || back.endsWith("\n")) {
  throw new Error("read-back length/newline check failed");
}
