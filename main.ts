// DompetKu household budget entrypoint

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });

const appSrcDir = join(rootDir, 'app');
const appDstDir = join(outputDir, 'app');
cpSync(appSrcDir, appDstDir, { recursive: true });

const screenshotsDstDir = join(outputDir, 'screenshots');
mkdirSync(screenshotsDstDir, { recursive: true });

const screenshotsSrcDir = join(rootDir, 'screenshots');
if (existsSync(screenshotsSrcDir)) {
  cpSync(screenshotsSrcDir, screenshotsDstDir, { recursive: true });
}

const dossierLimits = {
  text_max_bytes: 163840,
  screenshots: {
    max: 4,
    max_bytes: 262144,
  },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

try {
  const dossierResult = buildDossier(outputDir, dossierLimits);
  const dossierFilePath = join(outputDir, 'dossier.json');
  writeFileSync(dossierFilePath, dossierResult);
} catch (err) {
  console.error('An error occurred in main.ts while generating dossier.json:', err);
  process.exitCode = 1;
}
