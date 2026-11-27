// CheckedDeals hand-in program (Node 22, standard library only).
//
// The site itself is the static board in app/: plain files, no build step, no network. This program's one
// job is to hand it in the way make.fun's program/v1 harness expects — copy app/ and screenshots/ into the
// output directory and write dossier.json there with the vendored make.fun frontend library, so the sealed
// scorer can rebuild the same dossier from the same files and compare them byte for byte. That is why
// vendor/makefun-frontend.ts must stay exactly as the kit shipped it: any drift and the dossiers differ.
//
// Run it the way the grader does, with the output directory named by MAKEFUN_OUTPUT_DIR:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoDir, 'app'), join(outputDir, 'app'), { recursive: true });

const shotsDir = join(outputDir, 'screenshots');
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(repoDir, 'screenshots'))) {
  cpSync(join(repoDir, 'screenshots'), shotsDir, { recursive: true });
}

// The caps below are the scorer's own (see the kit's gate description): at most 4 screenshots of at most
// 256 KiB each, at most 993 files and directories in app/, at most 16 MiB of app files, and the dossier
// text capped at 160 KiB. Passing them here means buildDossier refuses anything the scorer would refuse,
// here at build time instead of after submission.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
