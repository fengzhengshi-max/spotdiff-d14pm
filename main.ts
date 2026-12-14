// Twin Lanterns — Spot the Difference (make.fun bounty entry, Node 22, stdlib only).
// The playable game is the static game/ folder (open game/index.html in desktop Chrome,
// no network, no build). This program hands the entry in: it copies game/ and
// screenshots/ next to this file into the output directory (/output in the grader,
// or $MAKEFUN_OUTPUT_DIR locally) and writes dossier.json there with the vendored
// make.fun library, so the dossier matches what the scorer rebuilds from the same files.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (!existsSync(join(here, 'game', 'index.html'))) {
  console.error('game/index.html is missing — nothing to hand in.');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: at most 4 screenshots of 256 KiB each, bounded game tree.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const dossier = buildDossier(out, caps);
writeFileSync(join(out, 'dossier.json'), dossier);

const shots = readdirSync(join(out, 'screenshots'))
  .map((name) => `${name} (${statSync(join(out, 'screenshots', name)).size} bytes)`)
  .join(', ');
console.log('Twin Lanterns handed in:');
console.log(`  game/        -> ${join(out, 'game')}`);
console.log(`  screenshots  -> ${shots || 'none'}`);
console.log(`  dossier.json -> ${join(out, 'dossier.json')} (${dossier.length} bytes)`);
