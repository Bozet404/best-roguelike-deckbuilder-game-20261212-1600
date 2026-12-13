# 🏮 Ember Ledger — The Nine Tolls

[![make.fun bounty](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/Bozet404/best-roguelike-deckbuilder-game-20261212-1600/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/Bozet404/best-roguelike-deckbuilder-game-20261212-1600/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)

A complete, original **roguelike deckbuilder** for the [make.fun](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
"best roguelike deckbuilder game" bounty. You are a toll-keeper on a drowned
canal: stamp receipts, soak hulls, light lanterns, and cross nine tolls to
face **The Ninth Tollkeeper**.

## Play

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
python3 -m http.server -d game 8080   # then visit http://localhost:8080
```

No build step, no network requests — every file the game loads lives under
`game/`.

## What's inside

- **3 keepers** with different starting decks, HP, gold and relics
  (Mira the Stamper, Otto the Dredger, Sable the Arsonist)
- **34 cards** — attacks, skills and powers with upgrades (+ versions),
  drafted 1-of-3 after every fight
- **Energy ⚡, hand, draw / discard / exhaust piles**, all clickable
- **12 enemies with exact intents** (⚔️ attack, 🛡️ guard, ⬆️ strength)
  shown before they act
- **Status combos**: 🔥 Burn ticks through Block, 💧 Soak adds damage to
  every hit, 💥 Brittle multiplies damage 1.5×, 🌀 Weak softens attacks
- **Branching canal map**: battles, elites (relic drops), rests
  (heal or upgrade), a floating shop (cards / relic / heal / card removal),
  and gamble events, ending in a boss fight
- **12 relics, 4 tonics**, gold economy, score, victory / defeat screens
- **Seeded runs** — the same seed always deals the same river
- Keyboard + mouse: `1`–`9` play cards, `E` end turn, `D` deck, `H` help,
  `Esc` cancel; synthesized sound effects with a mute toggle

## Hand-in

`main.ts` (Node 22) copies `game/` and `screenshots/` to the output
directory and writes `dossier.json` with `buildDossier` from the kit's
unchanged `vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## About

Built for make.fun — see the bounty page:
https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600

## License

MIT — see [LICENSE](LICENSE).
