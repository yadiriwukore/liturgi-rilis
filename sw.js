// Ditulis oleh alat/buat_web.mjs.
const AWAL = 'liturgi-web-', NAMA = AWAL + '055250cf123e';
const BERKAS = ["./assets/Lembaran-ClrtRZKJ.js","./assets/Lembaran-oEqzg_bx.css","./assets/bahasa-DsfZPH-Z.js","./assets/bingkai-CdCQ7sem.js","./assets/definitions-SkoswUOv.js","./assets/dist-B1JK2BgV.js","./assets/docx-BH8M8m7z.js","./assets/docxKaya-C8Yd_InA.js","./assets/freeshow-DsoOex3l.js","./assets/ibadah-BVwHI5XR.css","./assets/ibadah-BjbN9Po4.js","./assets/index-egn0m_Uq.js","./assets/index-fFe2zKF-.css","./assets/kalender-DjnoTfcL.js","./assets/kalender-Dkpx5aNi.js","./assets/ketuk-CgcY4_kc.js","./assets/latarSlide-CDbSUFlX.js","./assets/latarSlide-xPzhguhB.js","./assets/liturgi-0WJ-fHv6.js","./assets/pdf-CTEokwoP.js","./assets/pdf-DSXIsEoS.js","./assets/pdf.worker-nQ1KE7_F.js","./assets/pptx-BmbKMU9w.js","./assets/rolldown-runtime-DUjHZjTj.js","./assets/salindia-CN6GcbFc.js","./assets/salindia-DBgjhAy4.js","./assets/setlist-CX8738-6.js","./assets/src-DsciTmJ7.js","./assets/susunan-nGb1qBK6.js","./assets/tataletak-CD_FV6gB.js","./assets/tataletak-CTSs5cNM.js","./assets/tiru-B3RHnCU1.js","./assets/tiru-BZcdiZla.js","./assets/web-CE5Tce2H.js","./assets/web-b3hKdYLr.js","./assets/web-u6nmiJpT.js","./assets/word-BfSfmyGj.js","./assets/zip-BG8Tca4y.js","./assets/zip-CTj37tUH.js","./data/WEB.fsb","./data/lagu.json","./data/not.json","./data/pustaka.json","./font/Carlito-Bold.ttf","./font/Carlito-BoldItalic.ttf","./font/Carlito-Italic.ttf","./font/Carlito-Regular.ttf","./font/Inter-Bold.ttf","./font/Inter-BoldItalic.ttf","./font/Inter-Italic.ttf","./font/Inter-Regular.ttf","./font/Inter-latin-miring.woff2","./font/Inter-latin.woff2","./font/Inter-latinext-miring.woff2","./font/Inter-latinext.woff2","./font/Inter-tanda.woff2","./font/Tinos-Bold.ttf","./font/Tinos-BoldItalic.ttf","./font/Tinos-Italic.ttf","./font/Tinos-Regular.ttf","./ikon-180.png","./ikon-192.png","./ikon-512.png","./ikon.svg","./index.html","./kebijakan-privasi.html","./latar/betania.jpg","./latar/betlehem.jpg","./latar/galilea.jpg","./latar/getsemani.jpg","./latar/golgota.jpg","./latar/hermon.jpg","./latar/kana.jpg","./latar/karmel.jpg","./latar/kecil/betania.jpg","./latar/kecil/betlehem.jpg","./latar/kecil/galilea.jpg","./latar/kecil/getsemani.jpg","./latar/kecil/golgota.jpg","./latar/kecil/hermon.jpg","./latar/kecil/kana.jpg","./latar/kecil/karmel.jpg","./latar/kecil/siloam.jpg","./latar/kecil/sion.jpg","./latar/kecil/yeriko.jpg","./latar/kecil/yordan.jpg","./latar/siloam.jpg","./latar/sion.jpg","./latar/yeriko.jpg","./latar/yordan.jpg","./manifest.webmanifest","./ocr/ind.traineddata","./ocr/tesseract-core-simd-lstm.js","./ocr/tesseract-core-simd-lstm.wasm","./ocr/worker.min.js"];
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
