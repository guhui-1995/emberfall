// Emberfall — build step.
// Run with Node.js 22.18+:  node main.ts
// Copies the offline game into out/ and writes a small dossier beside it.
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const out: string = join(root, "out");

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });

const dossier = {
  title: "Emberfall — A Duel of Ash & Tide",
  kind: "original offline card game",
  players: "1 human vs AI (Mother Vesper)",
  health: 30,
  uniqueCards: 18,
  deckSize: 24,
  mechanics: [
    "ember energy that grows each round",
    "shield that soaks damage, pierce that ignores it",
    "healing, card draw, energy gain and drain effects",
    "fatigue damage when a deck runs out",
    "AI opponent that heals when hurt and shields when exposed",
  ],
  controls: "mouse, keys 1-7 to play a card, Enter to end turn, R to restart",
  network: "none — the game makes no network requests and runs from static files",
  entryPoint: "game/index.html",
};

writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log("Emberfall built into out/ — open out/game/index.html to play.");
