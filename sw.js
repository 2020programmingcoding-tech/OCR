const V='ocr-v1';
const FILES=['./','index.html','manifest.json','lib/tesseract.min.js','lib/worker.min.js','lib/pdf.min.js','lib/pdf.worker.min.js','lang/jpn.traineddata','lang/eng.traineddata',
'lib/tesseract-core.wasm.js','lib/tesseract-core-simd.wasm.js','lib/tesseract-core-lstm.wasm.js','lib/tesseract-core-simd-lstm.wasm.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
