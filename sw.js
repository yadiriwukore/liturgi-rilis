// Ditulis oleh alat/buat_web.mjs.
const AWAL = 'liturgi-web-', NAMA = AWAL + 'ed4616f8b22e';
const BERKAS = ["./assets/Lembaran-DiAnuKov.js","./assets/Lembaran-oEqzg_bx.css","./assets/bahasa-D_jkZVe9.js","./assets/bingkai-CaLcCp7J.js","./assets/definitions-SkoswUOv.js","./assets/dist-B1JK2BgV.js","./assets/docx-3cLASM2z.js","./assets/docxKaya-CjCK0OWl.js","./assets/freeshow-CMOlXHzb.js","./assets/ibadah-BWE4go0Q.css","./assets/ibadah-DmfRNiHp.js","./assets/index-0_Uvqtbb.css","./assets/index-3ED1fPBV.js","./assets/kalender-DjnoTfcL.js","./assets/kalender-Dkpx5aNi.js","./assets/ketuk-BCqCdTol.js","./assets/latarSlide-BvZSqh0A.js","./assets/latarSlide-DW62y1ZI.js","./assets/liturgi-CriUbVpr.js","./assets/pdf-Bv8-YhA5.js","./assets/pdf-CTEokwoP.js","./assets/pdf.worker-nQ1KE7_F.js","./assets/pptx-o0qVyHi_.js","./assets/rolldown-runtime-DUjHZjTj.js","./assets/salindia-BCEUa2Ht.js","./assets/salindia-CEH04cdg.js","./assets/setlist-Bqx7iRk-.js","./assets/src-DsciTmJ7.js","./assets/susunan-YqBaqr45.js","./assets/tataletak-BBSz-a8H.js","./assets/tataletak-L__llIJk.js","./assets/tiru-CkTP-wv5.js","./assets/tiru-D65j-UkQ.js","./assets/web-CE5Tce2H.js","./assets/web-b3hKdYLr.js","./assets/web-u6nmiJpT.js","./assets/word-DKjyzoFh.js","./assets/zip-BG8Tca4y.js","./assets/zip-CTj37tUH.js","./data/WEB.fsb","./data/lagu.json","./data/not.json","./data/pustaka.json","./font/Carlito-Bold.ttf","./font/Carlito-BoldItalic.ttf","./font/Carlito-Italic.ttf","./font/Carlito-Regular.ttf","./font/Inter-Bold.ttf","./font/Inter-BoldItalic.ttf","./font/Inter-Italic.ttf","./font/Inter-Regular.ttf","./font/Inter-latin-miring.woff2","./font/Inter-latin.woff2","./font/Inter-latinext-miring.woff2","./font/Inter-latinext.woff2","./font/Inter-tanda.woff2","./font/Tinos-Bold.ttf","./font/Tinos-BoldItalic.ttf","./font/Tinos-Italic.ttf","./font/Tinos-Regular.ttf","./ikon-180.png","./ikon-192.png","./ikon-512.png","./ikon.svg","./index.html","./kebijakan-privasi.html","./manifest.webmanifest","./ocr/ind.traineddata","./ocr/tesseract-core-simd-lstm.js","./ocr/tesseract-core-simd-lstm.wasm","./ocr/worker.min.js"];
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
