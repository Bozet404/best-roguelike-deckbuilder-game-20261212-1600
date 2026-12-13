// Hands Ember Ledger in: copies game/ and screenshots/ to the output
// directory and writes the dossier the judge reads.
import {cpSync, mkdirSync, readdirSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {buildDossier} from './vendor/makefun-game.ts';

const root = import.meta.dirname;
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(out, {recursive: true});
cpSync(join(root, 'game'), join(out, 'game'), {recursive: true});
cpSync(join(root, 'screenshots'), join(out, 'screenshots'), {recursive: true});

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: {max: 4, max_bytes: 262144},
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
});
writeFileSync(join(out, 'dossier.json'), dossier);
const shots = readdirSync(join(root, 'screenshots')).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort();
if (shots.length < 3 || shots.length > 4) throw new Error(`need 3 or 4 screenshots, found ${shots.length}`);
console.log(`Ember Ledger handed in: dossier.json ${dossier.length} bytes, cover ${shots[0]}, ${shots.length} screenshots`);
