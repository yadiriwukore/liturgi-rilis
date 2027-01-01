// Ditulis oleh alat/buat_web.mjs.
const AWAL = 'liturgi-web-', NAMA = AWAL + '85b863117f4f';
const BERKAS = ["./assets/Lembaran-CiGnkIaf.js","./assets/Lembaran-oEqzg_bx.css","./assets/bahasa-CwfGvEbX.js","./assets/bingkai-D8bvF8EA.js","./assets/definitions-SkoswUOv.js","./assets/dist-B1JK2BgV.js","./assets/docx-BhH3NfWs.js","./assets/docxKaya-D4IqBOhg.js","./assets/freeshow-B_mPNdSY.js","./assets/ibadah-BcXxMsQX.js","./assets/ibadah-CR1jgOfe.css","./assets/index-DTlg07ao.js","./assets/index-qqHH7p7u.css","./assets/kalender-DjnoTfcL.js","./assets/kalender-Dkpx5aNi.js","./assets/latarSlide-BK84G-v8.js","./assets/latarSlide-WMEe4jee.js","./assets/liturgi-DOoSvYLY.js","./assets/pdf-CTEokwoP.js","./assets/pdf-CdU6ngHv.js","./assets/pdf.worker-nQ1KE7_F.js","./assets/pptx-DYSw2aNX.js","./assets/rolldown-runtime-DUjHZjTj.js","./assets/rupaHuruf-BO6YuXnM.js","./assets/salindia-8DHx_C8F.js","./assets/salindia-JT2EtRxa.js","./assets/setlist-DprSK7mG.js","./assets/src-DsciTmJ7.js","./assets/susunan-Bbx0eCcv.js","./assets/tataletak-CUsR_hAp.js","./assets/tataletak-Ce11UH1Z.js","./assets/tiru-CcAXYC8c.js","./assets/tiru-Ciaey0cO.js","./assets/web-CE5Tce2H.js","./assets/web-b3hKdYLr.js","./assets/web-u6nmiJpT.js","./assets/word-NbdtFp46.js","./assets/zip-BG8Tca4y.js","./assets/zip-CTj37tUH.js","./data/WEB.fsb","./data/lagu.json","./data/not.json","./data/pustaka.json","./font/Carlito-Bold.ttf","./font/Carlito-BoldItalic.ttf","./font/Carlito-Italic.ttf","./font/Carlito-Regular.ttf","./font/Inter-Bold.ttf","./font/Inter-BoldItalic.ttf","./font/Inter-Italic.ttf","./font/Inter-Regular.ttf","./font/Inter-latin-miring.woff2","./font/Inter-latin.woff2","./font/Inter-latinext-miring.woff2","./font/Inter-latinext.woff2","./font/Inter-tanda.woff2","./font/Tinos-Bold.ttf","./font/Tinos-BoldItalic.ttf","./font/Tinos-Italic.ttf","./font/Tinos-Regular.ttf","./ikon-180.png","./ikon-192.png","./ikon-512.png","./ikon.svg","./index.html","./kebijakan-privasi.html","./latar/betania.jpg","./latar/betlehem.jpg","./latar/galilea.jpg","./latar/getsemani.jpg","./latar/hermon.jpg","./latar/kana.jpg","./latar/karmel.jpg","./latar/kecil/betania.jpg","./latar/kecil/betlehem.jpg","./latar/kecil/galilea.jpg","./latar/kecil/getsemani.jpg","./latar/kecil/hermon.jpg","./latar/kecil/kana.jpg","./latar/kecil/karmel.jpg","./latar/kecil/saron.jpg","./latar/kecil/siloam.jpg","./latar/kecil/sion.jpg","./latar/kecil/yeriko.jpg","./latar/kecil/yordan.jpg","./latar/saron.jpg","./latar/siloam.jpg","./latar/sion.jpg","./latar/yeriko.jpg","./latar/yordan.jpg","./manifest.webmanifest","./ocr/ind.traineddata","./ocr/tesseract-core-simd-lstm.js","./ocr/tesseract-core-simd-lstm.wasm","./ocr/worker.min.js"];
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
