import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

/**
 * Writes sw.js after a build, listing every file the game needs so it can be
 * played without internet, and the recorded music apart from them. The version changes whenever any file does.
 */
function offline(): Plugin {
  return {
    name: 'offline',
    apply: 'build',
    writeBundle({ dir }) {
      const files = readdirSync(dir!, { recursive: true, withFileTypes: true })
        .filter((f) => f.isFile() && f.name !== 'sw.js')
        .map((f) => path.relative(dir!, path.join(f.parentPath, f.name)).split(path.sep).join('/'))
        .sort();
      const hash = createHash('sha256');
      for (const f of files) hash.update(f).update(readFileSync(path.join(dir!, f)));
      const music = files.filter((f) => f.endsWith('.mp3')).map((f) => `./${f}`);
      const urls = files.filter((f) => !f.endsWith('.mp3')).map((f) => (f === 'index.html' ? './' : `./${f}`));
      const worker = readFileSync(path.resolve(__dirname, 'src/service-worker.js'), 'utf8')
        .replace("'__VERSION__'", JSON.stringify(hash.digest('hex').slice(0, 12)))
        .replace("['__FILES__']", JSON.stringify(urls))
        .replace("['__MUSIC__']", JSON.stringify(music));
      writeFileSync(path.join(dir!, 'sw.js'), worker);
    },
  };
}

export default defineConfig({
  // GitHub Pages serves the site from /<repo>/, so asset URLs need that
  // prefix. Everywhere else stays at the root.
  base: process.env.GITHUB_PAGES ? '/fairydoll2/' : '/',
  plugins: [react(), tailwindcss(), offline()],
});
