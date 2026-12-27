// Keeps the app working without internet after the first open.
var C="mb-borelog-v105";
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"].map(function(u){return new Request(u,{cache:"reload"});}));}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){if(e.request.method!=="GET")return;
  var rq=e.request;try{if(new URL(rq.url).origin===self.location.origin)rq=new Request(rq,{cache:"no-cache"});}catch(x){}
  e.respondWith(fetch(rq).then(function(r){var cp=r.clone();caches.open(C).then(function(c){c.put(e.request,cp);});return r;}).catch(function(){return caches.match(e.request).then(function(m){return m||caches.match("index.html");});}));});
