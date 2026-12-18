# Emberfall — A Duel of Ash & Tide

An original, complete card game that plays **fully offline** in a desktop
browser from its own static files. No network requests, no dependencies,
no build step required to play.

Mother Vesper has banked the harbour fires and means to keep them.
You are the Tidecaller. Outlast her, outplay her, and bring the light home.

## Play

Open `game/index.html` in any modern desktop browser. That is all.

- **Click a card** (or press **1–7**) to play it.
- **Enter** ends your turn. **R** restarts. The sound toggle is top-right.
- Screenshot states: `game/index.html?screen=table`, `?screen=win`,
  `?screen=loss` render deterministic mid-game / victory / defeat boards.

## Rules

- Both duelists start at **30 health**. Reduce Mother Vesper to zero first.
- **Ember** is your energy. It refills each round and grows by one
  (3 → 4 → 5 … up to 10), so bigger cards come online as the duel deepens.
- **Shield** soaks damage before health does. **Pierce** cards ignore shield.
- Cards can damage, heal, shield, draw, gain ember, or drain.
- Each deck has **24 cards** drawn from **18 unique designs** across five
  schools: ash, tide, thorn, stone and star.
- An empty deck burns: drawing from nothing deals escalating fatigue damage.
- Mother Vesper plays by the same rules. She heals when hurt, shields when
  exposed, and otherwise hits as hard as her ember allows.

## Build

```sh
node main.ts   # Node.js 22.18+; copies the game into out/ with a dossier
```

## Layout

```
game/index.html   the whole game: markup, styles, art, sound and logic
main.ts           Node build step that assembles out/
screenshots/      title, table, victory and defeat renders
dossier.md        design notes
```

All names, art direction, text and sounds are original to this project.
Sound is synthesised live with WebAudio; the visuals are CSS gradients,
typography, card frames and system-rendered symbols — there are no
external assets.

## License

MIT — see `LICENSE`.
