// Ditulis oleh alat/buat_web.mjs.
const AWAL = 'liturgi-web-', NAMA = AWAL + '890709ab6d5c';
const BERKAS = ["./assets/Lembaran-DFXSt7vp.css","./assets/Lembaran-DGvUWtHs.js","./assets/bahasa-BK0efrTE.js","./assets/bingkai-DTGTe-Sp.js","./assets/definitions-SkoswUOv.js","./assets/dist-B1JK2BgV.js","./assets/docx-BzR36fcj.js","./assets/docxKaya-Brg8as5d.js","./assets/freeshow-BwRyeQgB.js","./assets/ibadah-BA0657Vk.css","./assets/ibadah-hoCEnTwd.js","./assets/index-BuTPifhj.js","./assets/index-ZJFQ8nrm.css","./assets/kalender-DjnoTfcL.js","./assets/kalender-Dkpx5aNi.js","./assets/latarSlide-BIliSxdp.js","./assets/latarSlide-BtZhJCaN.js","./assets/liturgi-B9L5Ug3j.js","./assets/pdf-CTEokwoP.js","./assets/pdf-k0esz0-U.js","./assets/pdf.worker-nQ1KE7_F.js","./assets/periksaNot.worker-BYz_IC0M.js","./assets/pptx-DUlbB-2m.js","./assets/rolldown-runtime-DUjHZjTj.js","./assets/rupaHuruf--fCoGU8i.js","./assets/salindia-DUgBcASU.js","./assets/salindia-yza-cw1g.js","./assets/setlist-B4uv3RQ-.js","./assets/src-DsciTmJ7.js","./assets/susunan-DbfeYLcG.js","./assets/tataletak-BMpQ-u-j.js","./assets/tataletak-D3A_XeCz.js","./assets/tiru-CbTpoJ95.js","./assets/tiru-IxvCZYxH.js","./assets/web-CE5Tce2H.js","./assets/web-b3hKdYLr.js","./assets/web-u6nmiJpT.js","./assets/word-WNjhM3Eb.js","./assets/zip-CiafcgAo.js","./assets/zip-Dx6H0FW4.js","./data/WEB.fsb","./data/lagu.json","./data/not.json","./data/pustaka.json","./font/Carlito-Bold.ttf","./font/Carlito-BoldItalic.ttf","./font/Carlito-Italic.ttf","./font/Carlito-Regular.ttf","./font/Inter-Bold.ttf","./font/Inter-BoldItalic.ttf","./font/Inter-Italic.ttf","./font/Inter-Regular.ttf","./font/Inter-latin-miring.woff2","./font/Inter-latin.woff2","./font/Inter-latinext-miring.woff2","./font/Inter-latinext.woff2","./font/Inter-tanda.woff2","./font/Tinos-Bold.ttf","./font/Tinos-BoldItalic.ttf","./font/Tinos-Italic.ttf","./font/Tinos-Regular.ttf","./ikon-180.png","./ikon-192.png","./ikon-512.png","./ikon.svg","./index.html","./kebijakan-privasi.html","./latar/betania.jpg","./latar/betlehem.jpg","./latar/galilea.jpg","./latar/getsemani.jpg","./latar/hermon.jpg","./latar/kana.jpg","./latar/karmel.jpg","./latar/kecil/betania.jpg","./latar/kecil/betlehem.jpg","./latar/kecil/galilea.jpg","./latar/kecil/getsemani.jpg","./latar/kecil/hermon.jpg","./latar/kecil/kana.jpg","./latar/kecil/karmel.jpg","./latar/kecil/saron.jpg","./latar/kecil/siloam.jpg","./latar/kecil/sion.jpg","./latar/kecil/yeriko.jpg","./latar/kecil/yordan.jpg","./latar/saron.jpg","./latar/siloam.jpg","./latar/sion.jpg","./latar/yeriko.jpg","./latar/yordan.jpg","./manifest.webmanifest","./ocr/ind.traineddata","./ocr/tesseract-core-simd-lstm.js","./ocr/tesseract-core-simd-lstm.wasm","./ocr/worker.min.js"];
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
