// Ditulis oleh alat/buat_web.mjs.
const AWAL = 'liturgi-web-', NAMA = AWAL + 'fac89b431eea';
const BERKAS = ["./assets/Lembaran-CHUn47lI.css","./assets/Lembaran-DGgNeQEq.js","./assets/bingkai-CGcmW1XX.js","./assets/definitions-SkoswUOv.js","./assets/dist-B1JK2BgV.js","./assets/docx-7Oc9RUM4.js","./assets/docxKaya-C9ROPbpi.js","./assets/freeshow-CTke2N6B.js","./assets/ibadah-BMdu6VZA.css","./assets/ibadah-BieVE-9F.js","./assets/index-BWKp5J9D.js","./assets/index-mYZITBlD.css","./assets/kalender-DjnoTfcL.js","./assets/kalender-Dkpx5aNi.js","./assets/ketuk-Gb0akXQh.js","./assets/liturgi-9JChwgI1.js","./assets/pdf-CTEokwoP.js","./assets/pdf-DEOFk04s.js","./assets/pdf.worker-nQ1KE7_F.js","./assets/pptx-BLGyrh8_.js","./assets/rolldown-runtime-DUjHZjTj.js","./assets/salindia-8MemG04H.js","./assets/salindia-y-ZUtiaq.js","./assets/setlist-DQ9SsNIF.js","./assets/src-DsciTmJ7.js","./assets/tataletak-CFDnXc7Z.js","./assets/tataletak-Yawbt4LC.js","./assets/tiru-BNC61QnI.js","./assets/tiru-BQhfPK73.js","./assets/web-CE5Tce2H.js","./assets/web-b3hKdYLr.js","./assets/web-u6nmiJpT.js","./assets/word-yuyTzElx.js","./assets/zip-BG8Tca4y.js","./assets/zip-CTj37tUH.js","./data/WEB.fsb","./data/lagu.json","./data/not.json","./data/pustaka.json","./font/Carlito-Bold.ttf","./font/Carlito-BoldItalic.ttf","./font/Carlito-Italic.ttf","./font/Carlito-Regular.ttf","./font/Inter-Bold.ttf","./font/Inter-BoldItalic.ttf","./font/Inter-Italic.ttf","./font/Inter-Regular.ttf","./font/Inter-latin-miring.woff2","./font/Inter-latin.woff2","./font/Inter-latinext-miring.woff2","./font/Inter-latinext.woff2","./font/Inter-tanda.woff2","./font/Tinos-Bold.ttf","./font/Tinos-BoldItalic.ttf","./font/Tinos-Italic.ttf","./font/Tinos-Regular.ttf","./ikon-180.png","./ikon-192.png","./ikon-512.png","./ikon.svg","./index.html","./kebijakan-privasi.html","./manifest.webmanifest","./ocr/ind.traineddata","./ocr/tesseract-core-simd-lstm.js","./ocr/tesseract-core-simd-lstm.wasm","./ocr/worker.min.js"];
const AKAR = new URL('./', self.location).pathname;

self.addEventListener('install', (e) => e.waitUntil(caches.open(NAMA).then((c) => c.addAll(BERKAS.map((u) => new Request(u, { cache: 'reload' }))))));
// Versi baru menunggu sampai pengguna memintanya (atau semua jendela ditutup), supaya yang sedang disunting tidak terganti.
self.addEventListener('message', (e) => { if (e.data === 'pakai') self.skipWaiting(); });
// Dua simpanan lama dibiarkan untuk jendela lain yang masih menjalankan versi lama.
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const lama = (await caches.keys()).filter((k) => k.startsWith(AWAL) && k !== NAMA);
  await Promise.all(lama.slice(0, -2).map((k) => caches.delete(k)));
  await self.clients.claim();
})()));
// Cloudflare Pages mengalihkan "index.html" ke "./" dan membuang ".html": salinan hasil pengalihan ditolak peramban untuk membuka halaman, jadi dibungkus ulang.
const utuh = (j) => (j && j.redirected ? new Response(j.body, { status: j.status, headers: j.headers }) : j);
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(AKAR)) return;
  e.respondWith((async () => {
    const c = await caches.open(NAMA), cara = { ignoreVary: true, ignoreSearch: true };
    if (r.mode === 'navigate') return utuh((/\/kebijakan-privasi(\.html)?$/.test(u.pathname) && (await c.match('./kebijakan-privasi.html'))) || (await c.match('./index.html'))) || fetch(r);
    return (await c.match(r, cara)) || (await caches.match(r, cara)) || fetch(r);
  })());
});
