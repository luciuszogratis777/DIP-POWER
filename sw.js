const CACHE='dip-power-v1';
const FILES=["./", "index.html", "css/styles.css", "js/script.js", "manifest.webmanifest", "fonts/cinzel-500.woff2", "fonts/cinzel-600.woff2", "fonts/cinzel-700.woff2", "fonts/lora-400.woff2", "fonts/lora-500.woff2", "fonts/lora-600.woff2", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "images/bat256.jpg", "images/bat300.jpg", "images/bat335.jpg", "images/bat512.jpg", "images/bg1.jpg", "images/bg2.jpg", "images/bg3.jpg", "images/bg4.jpg", "images/bg5.jpg", "images/inv10.jpg", "images/inv4.jpg", "images/inv6.jpg", "images/job01.jpg", "images/job02.jpg", "images/job03.jpg", "images/job04.jpg", "images/job05.jpg", "images/job06.jpg", "images/job07.jpg", "images/job08.jpg", "images/job09.jpg", "images/job10.jpg", "images/job11.jpg", "images/job12.jpg", "images/logo.jpg", "images/panel.jpg", "images/work1.jpg", "images/work2.jpg", "images/work3.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res}).catch(()=>e.request.mode==='navigate'?caches.match('index.html'):undefined)));
});
