// Giữ sẵn mọi thứ để học khi không có mạng. Trang: lấy bản mới trước, mất mạng thì dùng bản đã lưu.
const C='tuvungthai-1',F=['./','manifest.json','icon.png',...[1,2,3,4,5,6,7].map(n=>'a/'+n+'.json')];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('tuvungthai-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const net=async r=>{const p=await fetch(r);if(p.ok)(await caches.open(C)).put(r,p.clone());return p};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
if(r.mode==='navigate')e.respondWith(net(r).catch(async()=>await caches.match(r)||caches.match('./')));
else e.respondWith(caches.match(r).then(m=>m||net(r)))});
