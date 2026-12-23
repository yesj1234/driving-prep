import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

function walkDir(dir: string, rootDir: string, acc: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkDir(full, rootDir, acc);
    } else {
      const rel = path.relative(rootDir, full).replace(/\\/g, '/');
      if (rel !== 'sw.js') acc.push(rel);
    }
  }
  return acc;
}

function offlineSwPlugin(): Plugin {
  return {
    name: 'offline-sw-plugin',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const base = '/driving-prep/';
      const allFiles = walkDir(distDir, distDir).sort();

      const hash = crypto
        .createHash('sha256')
        .update(allFiles.join('|'))
        .update(fs.readFileSync(path.join(distDir, 'index.html')))
        .digest('hex')
        .slice(0, 10);

      const coreAssets = [
        base,
        ...allFiles
          .filter((f) => !f.startsWith('images/pages/'))
          .map((f) => `${base}${f}`),
      ];
      const pageAssets = allFiles
        .filter((f) => f.startsWith('images/pages/'))
        .map((f) => `${base}${f}`);

      const swSource = `// Auto-generated offline Service Worker (version: ${hash})
const CACHE_NAME = 'driving-prep-${hash}';
const CORE_ASSETS = ${JSON.stringify(coreAssets, null, 2)};
const BACKGROUND_ASSETS = ${JSON.stringify(pageAssets, null, 2)};

async function cacheInBatches(cache, urls, batchSize = 6) {
  for (let i = 0; i < urls.length; i += batchSize) {
    const slice = urls.slice(i, i + batchSize);
    await Promise.all(
      slice.map(async (url) => {
        try {
          const existing = await cache.match(url);
          if (!existing) {
            const res = await fetch(url, { cache: 'no-cache' });
            if (res && res.ok) {
              await cache.put(url, res.clone());
            }
          }
        } catch (_) {
          // ignore individual network failures; runtime fetch will retry
        }
      })
    );
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cacheInBatches(cache, CORE_ASSETS, 6))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)));
      await self.clients.claim();
      const cache = await caches.open(CACHE_NAME);
      await cacheInBatches(cache, BACKGROUND_ASSETS, 4);
      const clients = await self.clients.matchAll({ includeUncontrolled: true });
      for (const client of clients) {
        client.postMessage({ type: 'OFFLINE_READY', cacheName: CACHE_NAME });
      }
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) {
    // Runtime cache for external fonts/CSS (e.g. Pretendard CDN)
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        try {
          const res = await fetch(req);
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        } catch (_) {
          return cached || Response.error();
        }
      })
    );
    return;
  }

  // Navigation requests: Network-first, fallback to cached index.html
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put('${base}index.html', copy));
          }
          return res;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_NAME);
          return (await cache.match('${base}index.html')) || (await cache.match('${base}'));
        })
    );
    return;
  }

  // Static app assets & images: Cache-first, fallback to network and cache
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(req);
      if (cached) return cached;
      try {
        const res = await fetch(req);
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      } catch (_) {
        return cached || Response.error();
      }
    })
  );
});
`;

      fs.writeFileSync(path.join(distDir, 'sw.js'), swSource, 'utf-8');
      console.log(
        `[offline-sw] Generated dist/sw.js (${hash}): ${coreAssets.length} core + ${pageAssets.length} background assets`
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), offlineSwPlugin()],
  base: '/driving-prep/',
});
