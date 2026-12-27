// Ditulis oleh alat/buat_web.mjs.
const AWAL = 'liturgi-web-', NAMA = AWAL + '2f5f9ae545f7';
const BERKAS = ["./assets/Lembaran-CWjyID2K.js","./assets/Lembaran-CnDsWFUG.css","./assets/bentang-SgcBGS2M.js","./assets/definitions-SkoswUOv.js","./assets/dist-B1JK2BgV.js","./assets/docx-DXlLy6fS.js","./assets/docxKaya-BaaMDSbc.js","./assets/freeshow-BuTcH1-6.js","./assets/ibadah-B8L2y9A7.js","./assets/ibadah-DjdicT-W.css","./assets/index-C6svnly5.css","./assets/index-FCtyJGNJ.js","./assets/kalender-CLdYh5r3.js","./assets/kalender-ytT8CaZg.js","./assets/ketuk-DjOIR8ee.js","./assets/liturgi-DVf1j9Kv.js","./assets/pdf-CTEokwoP.js","./assets/pdf-CqjLFovc.js","./assets/pdf.worker-nQ1KE7_F.js","./assets/pptx-BvYQN2_m.js","./assets/rolldown-runtime-DUjHZjTj.js","./assets/salindia-DULVwmer.js","./assets/salindia-Hn-KlpPL.js","./assets/setlist-udyrrjmt.js","./assets/src-DsciTmJ7.js","./assets/tataletak-CBxxzc7M.js","./assets/tataletak-Qu_Viax0.js","./assets/tiru-CwoiQXDV.js","./assets/tiru-DbiVq-2h.js","./assets/web-CE5Tce2H.js","./assets/web-b3hKdYLr.js","./assets/web-u6nmiJpT.js","./assets/word-Of9GrEum.js","./assets/zip-CZlTRpoL.js","./assets/zip-DvtnEeVo.js","./data/lagu.json","./data/not.json","./font/Carlito-Bold.ttf","./font/Carlito-BoldItalic.ttf","./font/Carlito-Italic.ttf","./font/Carlito-Regular.ttf","./font/Inter-Bold.ttf","./font/Inter-BoldItalic.ttf","./font/Inter-Italic.ttf","./font/Inter-Regular.ttf","./font/Inter-latin-miring.woff2","./font/Inter-latin.woff2","./font/Inter-latinext-miring.woff2","./font/Inter-latinext.woff2","./font/Inter-tanda.woff2","./font/Tinos-Bold.ttf","./font/Tinos-BoldItalic.ttf","./font/Tinos-Italic.ttf","./font/Tinos-Regular.ttf","./ikon-180.png","./ikon-192.png","./ikon-512.png","./ikon.svg","./index.html","./manifest.webmanifest","./ocr/ind.traineddata","./ocr/tesseract-core-simd-lstm.js","./ocr/tesseract-core-simd-lstm.wasm","./ocr/worker.min.js"];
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
