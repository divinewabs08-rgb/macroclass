// Kyros offline cache (the cache keeps its old internal name so older copies are cleared)
var CACHE = 'macroclass-1ca7bd5848fd';
var FILES = [["audio/by0-148ba7c7a3.mp3", "148ba7c7a3"], ["audio/by1-bb3dc38f5a.mp3", "bb3dc38f5a"], ["audio/by10-273abeceb7.mp3", "273abeceb7"], ["audio/by11-9d190ec188.mp3", "9d190ec188"], ["audio/by12-a035fdc52f.mp3", "a035fdc52f"], ["audio/by13-75f3ce0c9f.mp3", "75f3ce0c9f"], ["audio/by14-139e7c2adc.mp3", "139e7c2adc"], ["audio/by15-b292437a9e.mp3", "b292437a9e"], ["audio/by16-a723a45ef4.mp3", "a723a45ef4"], ["audio/by2-2210dd1a62.mp3", "2210dd1a62"], ["audio/by3-ae4ff387c9.mp3", "ae4ff387c9"], ["audio/by4-02a845b65b.mp3", "02a845b65b"], ["audio/by5-d3877fce79.mp3", "d3877fce79"], ["audio/by6-e6ac27d2bf.mp3", "e6ac27d2bf"], ["audio/by7-b8775909e8.mp3", "b8775909e8"], ["audio/by8-7289a4fa6c.mp3", "7289a4fa6c"], ["audio/by9-5b6dc2fd00.mp3", "5b6dc2fd00"], ["audio/ch0-ac00ce8bb4.mp3", "ac00ce8bb4"], ["audio/ch1-3b91ba49fa.mp3", "3b91ba49fa"], ["audio/ch10-e45066c488.mp3", "e45066c488"], ["audio/ch11-4efb38ce10.mp3", "4efb38ce10"], ["audio/ch12-fa59e73ed9.mp3", "fa59e73ed9"], ["audio/ch13-66f15b0b36.mp3", "66f15b0b36"], ["audio/ch2-30e6da065d.mp3", "30e6da065d"], ["audio/ch3-316cc8648a.mp3", "316cc8648a"], ["audio/ch4-0444da4671.mp3", "0444da4671"], ["audio/ch5-a66ce39ab7.mp3", "a66ce39ab7"], ["audio/ch6-dbf247d51f.mp3", "dbf247d51f"], ["audio/ch7-8a893ee20c.mp3", "8a893ee20c"], ["audio/ch8-90230977bd.mp3", "90230977bd"], ["audio/ch9-91af751b39.mp3", "91af751b39"], ["audio/fd0-a78295dfaa.mp3", "a78295dfaa"], ["audio/fd1-461a64f529.mp3", "461a64f529"], ["audio/fd10-34f145a87c.mp3", "34f145a87c"], ["audio/fd11-3ca1db96c5.mp3", "3ca1db96c5"], ["audio/fd12-45c0d76cd7.mp3", "45c0d76cd7"], ["audio/fd13-a294b4bb17.mp3", "a294b4bb17"], ["audio/fd14-8c50913552.mp3", "8c50913552"], ["audio/fd15-efb1e7d646.mp3", "efb1e7d646"], ["audio/fd2-f1b9e472d0.mp3", "f1b9e472d0"], ["audio/fd3-8e0eca1600.mp3", "8e0eca1600"], ["audio/fd4-f926c115f0.mp3", "f926c115f0"], ["audio/fd5-a211ae2662.mp3", "a211ae2662"], ["audio/fd6-5ee12a6e84.mp3", "5ee12a6e84"], ["audio/fd7-908762874b.mp3", "908762874b"], ["audio/fd8-4bf505caf2.mp3", "4bf505caf2"], ["audio/fd9-1c63e92a68.mp3", "1c63e92a68"], ["audio/sm0-70112ceaf0.mp3", "70112ceaf0"], ["audio/sm1-1574adabc5.mp3", "1574adabc5"], ["audio/sm10-1ae8c1626d.mp3", "1ae8c1626d"], ["audio/sm11-b78319405d.mp3", "b78319405d"], ["audio/sm12-037af8479c.mp3", "037af8479c"], ["audio/sm13-0e9da7311d.mp3", "0e9da7311d"], ["audio/sm14-a6b6c0a97e.mp3", "a6b6c0a97e"], ["audio/sm15-29876a10bf.mp3", "29876a10bf"], ["audio/sm16-cdcaa689b7.mp3", "cdcaa689b7"], ["audio/sm17-7745c50387.mp3", "7745c50387"], ["audio/sm18-58227b65f4.mp3", "58227b65f4"], ["audio/sm2-bc48de5564.mp3", "bc48de5564"], ["audio/sm3-932b8a2eea.mp3", "932b8a2eea"], ["audio/sm4-ba71d73029.mp3", "ba71d73029"], ["audio/sm5-40c613f7e2.mp3", "40c613f7e2"], ["audio/sm6-d32d6db60a.mp3", "d32d6db60a"], ["audio/sm7-78b0dffe85.mp3", "78b0dffe85"], ["audio/sm8-fd765298be.mp3", "fd765298be"], ["audio/sm9-21028b910e.mp3", "21028b910e"], ["audio/wc0-12ec5bd8ed.mp3", "12ec5bd8ed"], ["audio/wc1-c78f02e673.mp3", "c78f02e673"], ["audio/wc10-267be8b618.mp3", "267be8b618"], ["audio/wc2-cf96e9783a.mp3", "cf96e9783a"], ["audio/wc3-dbd65e2eee.mp3", "dbd65e2eee"], ["audio/wc4-cc0aa47a52.mp3", "cc0aa47a52"], ["audio/wc5-3cb0697b8c.mp3", "3cb0697b8c"], ["audio/wc6-5c82e3d5a0.mp3", "5c82e3d5a0"], ["audio/wc7-accd6c0cdb.mp3", "accd6c0cdb"], ["audio/wc8-e3be088b44.mp3", "e3be088b44"], ["audio/wc9-8abff8836f.mp3", "8abff8836f"], ["fonts/cormorant-italic.ttf", "642ac0bd84"], ["fonts/fonts.css", "f725a74f23"], ["fonts/inter-400.otf", "25ec92cc9f"], ["fonts/inter-500.otf", "b3c3a6767a"], ["fonts/inter-600.otf", "cf231bd1b9"], ["fonts/inter-700.otf", "fcd37ffc03"], ["fonts/inter-800.otf", "e78ee234b4"], ["fonts/jetbrainsmono.ttf", "a523546502"], ["fonts/manrope.ttf", "7e9d14fdfd"], ["icons/apple-touch-icon.png", "6f95e26ead"], ["icons/favicon-32.png", "52037894c3"], ["icons/favicon-64.png", "dbd8428ecd"], ["icons/icon-192.png", "32070be340"], ["icons/icon-512.png", "2fb5ed0bfb"], ["icons/logo-256.png", "fcb6729b50"], ["icons/maskable-192.png", "e62c0a5b55"], ["icons/maskable-512.png", "6a61dfd0ec"], ["index.html", "2d671a76a2"], ["manifest.webmanifest", "03f3320f9a"], ["media/banner-ref.png", "9f0201b7e3"], ["media/bb-bg.jpg", "b4045545bf"], ["media/bb-board.jpg", "0f0e169425"], ["media/bb-frame.png", "46f9912e41"], ["media/frame-ref.png", "73d90326a1"], ["media/intro-7d4d5c75b4.mp4", "7d4d5c75b4"], ["media/intro-end-09eeed88aa.jpg", "09eeed88aa"], ["media/intro-loop-9e6f47441e.mp4", "9e6f47441e"], ["media/intro-loop-c9bb2854c7.wav", "c9bb2854c7"], ["media/intro-splash-9e3c5b0e30.jpg", "9e3c5b0e30"], ["media/ribbon-ref.png", "7ae59af959"], ["media/sky.jpg", "94e91dc24d"], ["stockfish-19-lite-single.js", "c7ca5e62fb"], ["stockfish-19-lite-single.wasm", "069b9798ab"]];   // [file, content hash]
// a file whose own name carries its content hash (the narration packs, the films) is the same file in every version
var NAMED = /-[0-9a-f]{10}\.[a-z0-9]+$/i;
self.addEventListener('install', function (e) {
  // Each file is stored under file?v=<content hash>. An update copies every unchanged file from the copy already on the
  // device and downloads only what changed, so a new version is ready in moments, not after the whole app downloads again.
  // The ?v= also gets past any cached copy on the way (browser or CDN), so a new version never stores a stale file.
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(FILES.map(function (f) {
      var key = f[0] + '?v=' + f[1];
      return caches.match(key).then(function (r) { return r || (NAMED.test(f[0]) ? caches.match(f[0], { ignoreSearch: true }) : null); }).then(function (r) {
        if (r && r.status === 200) return c.put(key, r);
        return fetch(new Request(key, { cache: 'reload' })).then(function (resp) {
          if (!resp.ok) throw new Error(key + ' ' + resp.status);
          return c.put(key, resp);
        });
      });
    }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('macroclass-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  var root = new URL(self.registration.scope).pathname;
  if (url.pathname.indexOf(root + 'intro/') === 0 || url.pathname === root + 'intro') return;   // the intro site is not part of the app
  if (/\.mp4$/i.test(url.pathname)) {   // the films play from the cache, a byte range at a time, so they replay with no connection
    e.respondWith(caches.match(url.href, { ignoreSearch: true, cacheName: CACHE }).then(function (r) {
      if (!r) return fetch(req);
      var range = req.headers.get('range');
      if (!range) return r;
      return r.blob().then(function (blob) {
        var size = blob.size, m = /^bytes=(\d*)-(\d*)/.exec(range.trim()), a, z;
        if (!m || (m[1] === '' && m[2] === '')) return new Response(blob, { status: 200, headers: { 'Content-Type': 'video/mp4', 'Content-Length': String(size), 'Accept-Ranges': 'bytes' } });
        if (m[1] === '') { a = Math.max(0, size - parseInt(m[2], 10)); z = size - 1; }
        else { a = parseInt(m[1], 10); z = m[2] === '' ? size - 1 : Math.min(parseInt(m[2], 10), size - 1); }
        if (a >= size || a > z) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
        return new Response(blob.slice(a, z + 1), { status: 206, statusText: 'Partial Content', headers: {
          'Content-Type': 'video/mp4', 'Content-Range': 'bytes ' + a + '-' + z + '/' + size, 'Content-Length': String(z - a + 1), 'Accept-Ranges': 'bytes' } });
      });
    }).catch(function () { return fetch(req); }));
    return;
  }
  if (req.mode === 'navigate') {
    if (url.pathname !== root && url.pathname !== root + 'index.html') return;
    e.respondWith(caches.match('index.html', { cacheName: CACHE, ignoreSearch: true }).then(function (r) { return r || fetch(req); }));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (r) {
    return r || fetch(req).then(function (resp) {
      if (resp && resp.status === 200 && resp.type === 'basic') { var copy = resp.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      return resp;
    });
  }));
});
