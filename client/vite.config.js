import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/** Writes sw.js with the list of files to keep on the device. */
function serviceWorker() {
  return {
    name: 'service-worker',
    apply: 'build',
    generateBundle: {
      order: 'post',
      handler(options, bundle) {
        const template = readFileSync(join(import.meta.dirname, 'sw.js'), 'utf8');
        const publicDir = join(import.meta.dirname, 'public');
        const publicFiles = readdirSync(publicDir);
        // The cards are in English, so skip the fonts for other alphabets.
        const built = Object.keys(bundle).filter((f) => f !== 'index.html' && !/cyrillic|greek|vietnamese/.test(f));
        const entry = Object.values(bundle).find((f) => f.isEntry).fileName;

        // Built files have a hash in their name. The rest are hashed here.
        const hash = createHash('sha256').update(template).update(built.sort().join()).update(bundle['index.html'].source);
        for (const file of publicFiles) hash.update(readFileSync(join(publicDir, file)));

        this.emitFile({
          type: 'asset',
          fileName: 'sw.js',
          source: template
            .replace('__VERSION__', hash.digest('hex').slice(0, 12))
            .replace('__FILES__', JSON.stringify(['/', ...publicFiles.map((f) => `/${f}`), ...built.map((f) => `/${f}`)]))
            .replace('__ENTRY__', entry),
        });
      },
    },
  };
}

export default defineConfig({ plugins: [react(), serviceWorker()] });
