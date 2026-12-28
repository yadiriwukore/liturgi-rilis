// Ditulis oleh alat/buat_web.mjs.
const AWAL = 'liturgi-web-', NAMA = AWAL + '88ad34fd1b54';
const BERKAS = ["./assets/Lembaran-Bfjmcde5.css","./assets/Lembaran-Bz3bqeUP.js","./assets/bentang-DVqPec_v.js","./assets/bingkai-B3cWQDom.js","./assets/definitions-SkoswUOv.js","./assets/dist-B1JK2BgV.js","./assets/docx-D4TIWzm1.js","./assets/docxKaya-DlrWw2lk.js","./assets/freeshow-CDeqwKfB.js","./assets/ibadah-C1bz1Ccu.css","./assets/ibadah-CAWQ6dxU.js","./assets/index-C9n62Hkz.css","./assets/index-uPXxQyf2.js","./assets/kalender-CeaPRBUR.js","./assets/kalender-DNek3WZo.js","./assets/ketuk-DYl8SqaQ.js","./assets/liturgi-DJnaKasp.js","./assets/pdf-B_-hSNlt.js","./assets/pdf-CTEokwoP.js","./assets/pdf.worker-nQ1KE7_F.js","./assets/pptx-Dy-IdMR_.js","./assets/rolldown-runtime-DUjHZjTj.js","./assets/salindia-CiUDzwIl.js","./assets/salindia-DlIIsDYy.js","./assets/setlist-Dl_4B1Wd.js","./assets/src-DsciTmJ7.js","./assets/tataletak-1oxR_Trn.js","./assets/tataletak-fmNAvkg9.js","./assets/tiru-CvaGWopn.js","./assets/tiru-KhY2y0MR.js","./assets/web-CE5Tce2H.js","./assets/web-b3hKdYLr.js","./assets/web-u6nmiJpT.js","./assets/word-CTcjeqMj.js","./assets/zip-BG8Tca4y.js","./assets/zip-CTj37tUH.js","./data/lagu.json","./data/not.json","./data/pustaka.json","./font/Carlito-Bold.ttf","./font/Carlito-BoldItalic.ttf","./font/Carlito-Italic.ttf","./font/Carlito-Regular.ttf","./font/Inter-Bold.ttf","./font/Inter-BoldItalic.ttf","./font/Inter-Italic.ttf","./font/Inter-Regular.ttf","./font/Inter-latin-miring.woff2","./font/Inter-latin.woff2","./font/Inter-latinext-miring.woff2","./font/Inter-latinext.woff2","./font/Inter-tanda.woff2","./font/Tinos-Bold.ttf","./font/Tinos-BoldItalic.ttf","./font/Tinos-Italic.ttf","./font/Tinos-Regular.ttf","./ikon-180.png","./ikon-192.png","./ikon-512.png","./ikon.svg","./index.html","./manifest.webmanifest","./ocr/ind.traineddata","./ocr/tesseract-core-simd-lstm.js","./ocr/tesseract-core-simd-lstm.wasm","./ocr/worker.min.js"];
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
