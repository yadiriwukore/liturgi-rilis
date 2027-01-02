// Ditulis oleh alat/buat_web.mjs.
const AWAL = 'liturgi-web-', NAMA = AWAL + 'febd567e5f32';
const BERKAS = ["./assets/Lembaran-B33c7Ntz.js","./assets/Lembaran-oEqzg_bx.css","./assets/bahasa-DPnz1YTr.js","./assets/bingkai-CcgzjrT5.js","./assets/definitions-SkoswUOv.js","./assets/dist-B1JK2BgV.js","./assets/docx-CEHFmEd7.js","./assets/docxKaya-BWmLFJn_.js","./assets/freeshow-Dvjv2LWt.js","./assets/ibadah-C6ao9RoG.css","./assets/ibadah-uoAg-CS0.js","./assets/index-BzViKpWj.js","./assets/index-qqHH7p7u.css","./assets/kalender-DjnoTfcL.js","./assets/kalender-Dkpx5aNi.js","./assets/latarSlide-DJdr096h.js","./assets/latarSlide-DmrY-XdM.js","./assets/liturgi-PtM9o_E3.js","./assets/pdf-BR2O27nz.js","./assets/pdf-CTEokwoP.js","./assets/pdf.worker-nQ1KE7_F.js","./assets/pptx-DdUjE5We.js","./assets/rolldown-runtime-DUjHZjTj.js","./assets/rupaHuruf-D3VcsLBh.js","./assets/salindia-4Xc22Q3m.js","./assets/salindia-Bh49Wqn7.js","./assets/setlist-D7-zej61.js","./assets/src-DsciTmJ7.js","./assets/susunan-DWUKlNuQ.js","./assets/tataletak-C1aw-MJc.js","./assets/tataletak-DoUm9e4w.js","./assets/tiru-BJ-C8P6p.js","./assets/tiru-BPoKt-Iw.js","./assets/web-CE5Tce2H.js","./assets/web-b3hKdYLr.js","./assets/web-u6nmiJpT.js","./assets/word-BDHFGzs4.js","./assets/zip-BG8Tca4y.js","./assets/zip-CTj37tUH.js","./data/WEB.fsb","./data/lagu.json","./data/not.json","./data/pustaka.json","./font/Carlito-Bold.ttf","./font/Carlito-BoldItalic.ttf","./font/Carlito-Italic.ttf","./font/Carlito-Regular.ttf","./font/Inter-Bold.ttf","./font/Inter-BoldItalic.ttf","./font/Inter-Italic.ttf","./font/Inter-Regular.ttf","./font/Inter-latin-miring.woff2","./font/Inter-latin.woff2","./font/Inter-latinext-miring.woff2","./font/Inter-latinext.woff2","./font/Inter-tanda.woff2","./font/Tinos-Bold.ttf","./font/Tinos-BoldItalic.ttf","./font/Tinos-Italic.ttf","./font/Tinos-Regular.ttf","./ikon-180.png","./ikon-192.png","./ikon-512.png","./ikon.svg","./index.html","./kebijakan-privasi.html","./latar/betania.jpg","./latar/betlehem.jpg","./latar/galilea.jpg","./latar/getsemani.jpg","./latar/hermon.jpg","./latar/kana.jpg","./latar/karmel.jpg","./latar/kecil/betania.jpg","./latar/kecil/betlehem.jpg","./latar/kecil/galilea.jpg","./latar/kecil/getsemani.jpg","./latar/kecil/hermon.jpg","./latar/kecil/kana.jpg","./latar/kecil/karmel.jpg","./latar/kecil/saron.jpg","./latar/kecil/siloam.jpg","./latar/kecil/sion.jpg","./latar/kecil/yeriko.jpg","./latar/kecil/yordan.jpg","./latar/saron.jpg","./latar/siloam.jpg","./latar/sion.jpg","./latar/yeriko.jpg","./latar/yordan.jpg","./manifest.webmanifest","./ocr/ind.traineddata","./ocr/tesseract-core-simd-lstm.js","./ocr/tesseract-core-simd-lstm.wasm","./ocr/worker.min.js"];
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
