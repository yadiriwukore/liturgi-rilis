// Ditulis oleh alat/buat_web.mjs.
const AWAL = 'liturgi-web-', NAMA = AWAL + 'ce11449ac2f3';
const BERKAS = ["./assets/Lembaran-BbrZDO5-.js","./assets/Lembaran-DWDzxCzk.css","./assets/definitions-SkoswUOv.js","./assets/dist-B1JK2BgV.js","./assets/docx-DXlLy6fS.js","./assets/freeshow-pJYUrIwD.js","./assets/ibadah-DAUPodnW.js","./assets/ibadah-D_F62NDu.css","./assets/index-Bpma4piL.css","./assets/index-uknsBiZr.js","./assets/kalender-BqnOgi8T.js","./assets/kalender-SUMzgP3p.js","./assets/liturgi-CbF773mZ.js","./assets/pdf-BeVDVT-t.js","./assets/pptx-CDPQdOK6.js","./assets/salindia-CCtnQOwK.js","./assets/salindia-UtdrNiXg.js","./assets/setlist-pjMzk8VY.js","./assets/tataletak-CtEs_CSi.js","./assets/tataletak-DmybS0X2.js","./assets/tiru-CGZcNDyV.js","./assets/tiru-Dtb3s1lW.js","./assets/web-CE5Tce2H.js","./assets/web-b3hKdYLr.js","./assets/web-u6nmiJpT.js","./assets/word-_6MjaYU3.js","./assets/zip-CZlTRpoL.js","./assets/zip-DvtnEeVo.js","./data/lagu.json","./data/not.json","./font/Carlito-Bold.ttf","./font/Carlito-BoldItalic.ttf","./font/Carlito-Italic.ttf","./font/Carlito-Regular.ttf","./font/Inter-Bold.ttf","./font/Inter-BoldItalic.ttf","./font/Inter-Italic.ttf","./font/Inter-Regular.ttf","./font/PlusJakartaSans.woff2","./font/Tinos-Bold.ttf","./font/Tinos-BoldItalic.ttf","./font/Tinos-Italic.ttf","./font/Tinos-Regular.ttf","./ikon-180.png","./ikon-192.png","./ikon-512.png","./ikon.svg","./index.html","./manifest.webmanifest"];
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
