import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

// Pages HTML, CSS et JS classiques : copiés tels quels dans dist/.
// Le dossier images/ est copié aussi (Vite ne le fait pas tout seul pour des pages HTML classiques).
const PAGES = ['index.html', 'alevins.html', 'poissons.html', 'elevage.html', 'actualites.html', 'contact.html'];

export default defineConfig({
  base: './',
  build: {
    // Vite ne doit pas réécrire les pages : on les copie telles quelles.
    rollupOptions: { input: path.resolve(__dirname, 'vite-entry.js') },
  },
  plugins: [
    {
      name: 'copy-static-site',
      apply: 'build',
      closeBundle() {
        const dist = path.resolve(__dirname, 'dist');
        fs.mkdirSync(dist, { recursive: true });
        for (const dir of ['css', 'js', 'images']) {
          fs.cpSync(path.resolve(__dirname, dir), path.resolve(dist, dir), { recursive: true });
        }
        for (const page of PAGES) {
          fs.copyFileSync(path.resolve(__dirname, page), path.resolve(dist, page));
        }
        fs.writeFileSync(path.resolve(dist, '.nojekyll'), '');
      },
    },
  ],
});
