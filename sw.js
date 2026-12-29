// Ditulis oleh alat/buat_web.mjs.
const AWAL = 'liturgi-web-', NAMA = AWAL + '3c4fad4a7f52';
const BERKAS = ["./assets/Lembaran-26N1uWlW.js","./assets/Lembaran-CHUn47lI.css","./assets/bingkai-BToL4Q6R.js","./assets/definitions-SkoswUOv.js","./assets/dist-B1JK2BgV.js","./assets/docx-B7TNqGSD.js","./assets/docxKaya-rpcP0BcU.js","./assets/freeshow-B6ijmRWU.js","./assets/ibadah-D1D0pjEo.js","./assets/ibadah-xLWm5xUs.css","./assets/index-CAUQrRT2.js","./assets/index-mYZITBlD.css","./assets/kalender-B173o8UN.js","./assets/kalender-DdCOPTDx.js","./assets/ketuk-IESnpoB2.js","./assets/liturgi-BJEtjayt.js","./assets/pdf-CTEokwoP.js","./assets/pdf-DU6ptbdE.js","./assets/pdf.worker-nQ1KE7_F.js","./assets/pptx-Dbk7EgQD.js","./assets/rolldown-runtime-DUjHZjTj.js","./assets/salindia-BFq07_Z_.js","./assets/salindia-tfsNmY1I.js","./assets/setlist-7Y6n2i3a.js","./assets/src-DsciTmJ7.js","./assets/tataletak-BuwlXFGj.js","./assets/tataletak-DnYUigF5.js","./assets/tiru-D1TZdpte.js","./assets/tiru-Dl4Wx0yM.js","./assets/web-CE5Tce2H.js","./assets/web-b3hKdYLr.js","./assets/web-u6nmiJpT.js","./assets/word-BEXb3RIJ.js","./assets/zip-BG8Tca4y.js","./assets/zip-CTj37tUH.js","./data/lagu.json","./data/not.json","./data/pustaka.json","./font/Carlito-Bold.ttf","./font/Carlito-BoldItalic.ttf","./font/Carlito-Italic.ttf","./font/Carlito-Regular.ttf","./font/Inter-Bold.ttf","./font/Inter-BoldItalic.ttf","./font/Inter-Italic.ttf","./font/Inter-Regular.ttf","./font/Inter-latin-miring.woff2","./font/Inter-latin.woff2","./font/Inter-latinext-miring.woff2","./font/Inter-latinext.woff2","./font/Inter-tanda.woff2","./font/Tinos-Bold.ttf","./font/Tinos-BoldItalic.ttf","./font/Tinos-Italic.ttf","./font/Tinos-Regular.ttf","./ikon-180.png","./ikon-192.png","./ikon-512.png","./ikon.svg","./index.html","./kebijakan-privasi.html","./manifest.webmanifest","./ocr/ind.traineddata","./ocr/tesseract-core-simd-lstm.js","./ocr/tesseract-core-simd-lstm.wasm","./ocr/worker.min.js"];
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
    if (r.mode === 'navigate') return (u.pathname.endsWith('/kebijakan-privasi.html') && (await c.match(r, cara))) || (await c.match('./index.html')) || fetch(r);
    return (await c.match(r, cara)) || (await caches.match(r, cara)) || fetch(r);
  })());
});
