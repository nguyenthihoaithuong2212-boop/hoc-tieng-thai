// Service worker: cho phép cài trang lên màn hình chính (iPad, iPhone, Android, máy tính)
// và mở lại được bài học khi mạng chập chờn.
// Trang và mã luôn lấy bản mới từ mạng trước, chỉ dùng bản lưu khi mất mạng.
// Font chữ thì dùng bản đã lưu cho nhanh. Đăng nhập và Firestore không đi qua đây.
const CACHE = 'hoc-tieng-thai-v1';
const SHELL = [
  './',
  './index.html',
  './lo-trinh.html',
  './content.js',
  './auth.js',
  './firebase-config.js',
  './manifest.webmanifest',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Font Google: dùng bản đã lưu, nếu chưa có thì tải rồi lưu lại.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') c.put(req, res.clone());
      return res;
    }));
    return;
  }

  // Chỉ xử lý file của chính trang; mọi thứ khác (Firebase, Google) đi thẳng ra mạng.
  if (url.origin !== self.location.origin) return;

  e.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true })
        .then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});
