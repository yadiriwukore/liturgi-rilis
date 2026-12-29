// Ditulis oleh alat/buat_web.mjs.
const AWAL = 'liturgi-web-', NAMA = AWAL + '6175d24a9b22';
const BERKAS = ["./assets/Lembaran-CTzXYAaQ.js","./assets/Lembaran-CzDnM0j3.css","./assets/bentang-BPD56jIv.js","./assets/bingkai-BmTeN_C-.js","./assets/definitions-SkoswUOv.js","./assets/dist-B1JK2BgV.js","./assets/docx-CK0dauqP.js","./assets/docxKaya-BaIRnJPv.js","./assets/freeshow-DpehpgPA.js","./assets/ibadah-RcvaGiOK.js","./assets/ibadah-m480MxMN.css","./assets/index-CV-l265d.js","./assets/index-k1M-ROdf.css","./assets/kalender-CeaPRBUR.js","./assets/kalender-DNek3WZo.js","./assets/ketuk-CGixHeGx.js","./assets/liturgi-CQNW8WQv.js","./assets/pdf-66H6sA8w.js","./assets/pdf-CTEokwoP.js","./assets/pdf.worker-nQ1KE7_F.js","./assets/pptx-yWwQqFF2.js","./assets/rolldown-runtime-DUjHZjTj.js","./assets/salindia-Dx9msddZ.js","./assets/salindia-GWsKTsWN.js","./assets/setlist-CtWrWuj5.js","./assets/src-DsciTmJ7.js","./assets/tataletak-C36nf8vB.js","./assets/tataletak-CP-IOYqn.js","./assets/tiru-DVQ8LPhr.js","./assets/tiru-dOG17uxa.js","./assets/web-CE5Tce2H.js","./assets/web-b3hKdYLr.js","./assets/web-u6nmiJpT.js","./assets/word-BP4XFFrm.js","./assets/zip-BG8Tca4y.js","./assets/zip-CTj37tUH.js","./data/lagu.json","./data/not.json","./data/pustaka.json","./font/Carlito-Bold.ttf","./font/Carlito-BoldItalic.ttf","./font/Carlito-Italic.ttf","./font/Carlito-Regular.ttf","./font/Inter-Bold.ttf","./font/Inter-BoldItalic.ttf","./font/Inter-Italic.ttf","./font/Inter-Regular.ttf","./font/Inter-latin-miring.woff2","./font/Inter-latin.woff2","./font/Inter-latinext-miring.woff2","./font/Inter-latinext.woff2","./font/Inter-tanda.woff2","./font/Tinos-Bold.ttf","./font/Tinos-BoldItalic.ttf","./font/Tinos-Italic.ttf","./font/Tinos-Regular.ttf","./ikon-180.png","./ikon-192.png","./ikon-512.png","./ikon.svg","./index.html","./manifest.webmanifest","./ocr/ind.traineddata","./ocr/tesseract-core-simd-lstm.js","./ocr/tesseract-core-simd-lstm.wasm","./ocr/worker.min.js"];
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
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(AKAR)) return;
  e.respondWith((async () => {
    const c = await caches.open(NAMA), cara = { ignoreVary: true, ignoreSearch: true };
    if (r.mode === 'navigate') return (await c.match('./index.html')) || fetch(r);
    return (await c.match(r, cara)) || (await caches.match(r, cara)) || fetch(r);
  })());
});
