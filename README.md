[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/fengzhengshi-max/spotdiff-d14pm/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/fengzhengshi-max/spotdiff-d14pm/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

# Twin Lanterns — Spot the Difference

Two pictures, almost twins. Four hand-drawn scenes — **Harbor Dawn** (7 differences),
**Pine Cabin** (8), **Night Market** (9) and **Coral Reef** (10) — each painted twice
in code on canvas, with a handful of quiet changes between the original and its twin:
a lighthouse lamp gone dark, a snowman's scarf swapped, a cat that left its crate,
a treasure chest that shut its lid.

## How to play

Open `game/index.html` in a desktop browser. No build, no network, no dependencies.

- Click a difference on **either** picture; a green ring and check mark appear on both.
- The big counter always shows how many differences are **still to find**, with a pip
  for each one that fills in as you find it.
- A wrong click costs 5 seconds and 25 points. Finding one quickly earns a speed bonus.
- Three hints per picture circle a hiding place in gold (for 50 points).
- Finish a picture for a star rating, then move on to the next scene.
- Keyboard play: arrow keys move the golden ring, `Tab` switches picture, `Enter`
  guesses, `1`–`4` pick a level, `H` hints, `R` restarts. Sound effects are synthesized
  with WebAudio and can be muted.

Every scene is drawn procedurally in a single static HTML file — gradients, lanterns,
coral branches, steam, snow — so the "twin" is the same drawing code with the
difference switches flipped, guaranteeing the pictures match everywhere else.

## Run the hand-in program

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` into `out/` and writes `out/dossier.json`
using the vendored `vendor/makefun-game.ts` (Node 22, standard library only).
Screenshot presets used for `screenshots/` are built in: open
`game/index.html?shot=1` … `?shot=4` for mid-game states of each scene.

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
