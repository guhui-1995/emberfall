# Emberfall — dossier

**One line:** a complete, original, offline card duel against an AI keeper
of stolen fire, playable from a single static HTML file.

## What the screenshots show

1. **Title** — the Emberfall crest, the premise, and the three rules that
   matter (play cards, shield first, 30 health).
2. **Table, round 5** — both duelists with health bars, shield totals and
   ember pips; Vesper's hand as card backs; the last card each side played
   face-up on the table; a five-card player hand with readable costs,
   schools, effects and flavour text; and the Chronicle log narrating play.
3. **Victory** — "The Light Returns", with rounds, cards played, damage
   dealt and health remaining.
4. **Defeat** — "The Ash Prevails", same statistics, honest about the loss.

## Design

- **Readable at a glance.** Every card shows its ember cost in a flame
  medallion, its school by colour and label, one clear effect line with the
  numbers bolded, and a line of flavour. Nothing needs a tooltip.
- **A real arc.** Ember grows from 3 to 10, so the early game is darts and
  veils and the late game is comets and novas. Shield-versus-pierce gives
  defence a counter, healing gives comebacks a path, and fatigue guarantees
  the duel ends.
- **An opponent with habits.** Mother Vesper heals when hurt, shields when
  exposed, and otherwise spends her ember on damage — readable enough to
  plan against, strong enough to punish greed.
- **Original everything.** Names, schools, text, layout, gradients and the
  WebAudio chimes are made for this game. No external assets, fonts, or
  network calls; it runs from `file://` with the cable pulled.

## Controls

Mouse, or keys **1–7** to play a card, **Enter** to end the turn,
**R** to restart. Sound can be toggled top-right.
