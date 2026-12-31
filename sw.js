const release="89dc143d43d8b40d9cfe",files=[{"path":"art/allies.webp","hash":"76777a5180a88b7c9da60069d8f8af938a97e5600262437f029dcff3dc8e9517","size":99802},{"path":"art/arms.webp","hash":"3c5f09bcea813d82a58a71630c4661627d08efc653b10d89e6c0683fa2ee8d1e","size":510214},{"path":"art/blades.webp","hash":"9d298ed35f66e02bd0dbf05b43f135bc716d3a3dfa5a738e296017761f6678e6","size":491112},{"path":"art/boots.webp","hash":"2d7ff89eb568470de5a4bdba06e5c508a1afe219a718ec4eaf1748c94fffe2d1","size":84428},{"path":"art/chronicle.webp","hash":"bd47769a9df4d5a2ff3161a725f5d1634260e4add2c0ece533f345aaa50bf7d4","size":441046},{"path":"art/crane.webp","hash":"a50b0b2c4c2dcceff2902791e63bad345b2291fc1718b7b2f0034685124abdf0","size":270130},{"path":"art/faces.webp","hash":"07e8ea48570bc73639750ad10062dc80ebfda5d38a599d6dd9e305903595587a","size":339712},{"path":"art/forge.webp","hash":"87ea516b47367b67eb70fc0bcef0fcbdb85b3edf5190a81c10fbe0a0a1a42fa1","size":67620},{"path":"art/frontiers.webp","hash":"b0953eec536c49fc9ce686792898b473e8c8d8b01cd4ee1db72f0ce7097d4345","size":351640},{"path":"art/grounds.webp","hash":"31635871339626bb1f59487e3abf69ef4ee9a3c1040392be7579e05552536bd4","size":260006},{"path":"art/handheld.webp","hash":"160dfa921ea37bb4892eccf70323520dbfbab778bc31e2da90b6b490c71354f2","size":321676},{"path":"art/hats.webp","hash":"779883d486ed7dd6b82eefd1feeaee7291169bf95bddc1c9c2357c8805567719","size":226826},{"path":"art/icon-180.png","hash":"f7915858acf7333f5a301fbb6c7a9e9b0140c29cc90496ff78a1f433ba65494e","size":73834},{"path":"art/icon-192.png","hash":"65cb475f6a30ffd631ef4f4a34f76a365f14d88a14e40e5469b2d6722f4c448a","size":83577},{"path":"art/icon-512.png","hash":"723ea3a9eb9e4d4e58df09d206c438885b2272a9635ea0e758a28626912719e9","size":558666},{"path":"art/kingdom.webp","hash":"fb735ef16cb0bd4197efc7fd2fced0adcf6c2f179fb1ea6435ec35898d85a0d4","size":564818},{"path":"art/mentors.webp","hash":"2ac31a789b66e645b48c80b074a0d043533a76d757d29898dce247a7ff00d4f6","size":23160},{"path":"art/ninja.webp","hash":"25084819311c66f7e1374f1e8fa487a4a0347698e438371402f02ea7d7c24523","size":354616},{"path":"art/robes.webp","hash":"fb9d0c4c599395bc43ec8d6c26c8e7a8ef2581fd3dc5aa621beefe9fdcaa33d0","size":392948},{"path":"art/shaman.webp","hash":"11d12624b3a3ddbc33f522310c278d18fe1af906e23d276b95b8d87b94a9ec5f","size":395418},{"path":"art/shields.webp","hash":"59c8b64e7c6ae3ed7438cc53f4abdad0f5c033327a2c2f422a24d3fe0247a568","size":167298},{"path":"art/sura.webp","hash":"390d9b560e66c2072e1818983ae500e12126fe24796e93b4352c56d592ffbfa0","size":370502},{"path":"art/valley.webp","hash":"3f4083e78bf5dab7a1ff1fb60be4d812fc46219fd687a032d2bf548b43145bad","size":322592},{"path":"art/voices.webp","hash":"31acca32ef770c1332a356aec672688446b7605b66e7e89797c1ccd10e9b482e","size":413118},{"path":"art/warrior.webp","hash":"6d5a6baee55196ef886be41c90c0daa2a54ba38d2a94a3a85b1ec481a366a9e3","size":408622},{"path":"art/warriors.webp","hash":"84a94f3563bd085006d5ac0e89b1304956918aab0e325e88de0b778e6f6fda7f","size":224816},{"path":"assets/index-Bb1uzAZi.css","hash":"25fd13d45767ba19f7e9fee4f988dca0027b1a24fb5774727a56fb9481a7f58f","size":46243},{"path":"assets/index-BlTd3ziH.js","hash":"94c6403a2ee134cc231cbd6b3d893f9371eeea69672fd0ac5fecf70167a4474f","size":3852323},{"path":"index.html","hash":"9f959bb20e383827869752eaaca84a580e649e2641d647a47f82b2e1bb0c5a98","size":887},{"path":"manifest.webmanifest","hash":"ffcfdd14c94b2a0d293d624effb8f0c3c35cda0c6f187a7fa3ece440721ebe32","size":355},{"path":"notices.txt","hash":"b5a3acd3258fb92e2ac055cfba9491c6db3902439d8c886b8b58a9276ec834e4","size":16851}];
// The build supplies release and files. Only install or explicit repair may access the network.
const scope=self.registration.scope
const prefix='sc-next:'+scope+':'
const key=prefix+release
const url=file=>new URL(file.path,scope).href
const size=files.reduce((s,f)=>s+f.size,0)
const notify=async info=>{
  const clients=await self.clients.matchAll({includeUncontrolled:true,type:'window'})
  for(const client of clients)if(client.url.startsWith(scope))client.postMessage({...info,release,size,count:files.length})
}
async function intact(r,f){
  if(!r||r.status!==200||r.redirected||r.type==='opaque')return false
  const type=(r.headers.get('content-type')||'').toLowerCase()
  if(f.path.endsWith('.html')?!type.includes('text/html'):type.includes('text/html'))return false
  if(f.path.endsWith('.js')&&!/(java|ecma)script/.test(type))return false
  if(f.path.endsWith('.css')&&!type.includes('text/css'))return false
  const bytes=await r.arrayBuffer()
  if(bytes.byteLength!==f.size)return false
  const hash=await crypto.subtle.digest('SHA-256',bytes)
  return Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('')===f.hash
}
let installer
async function authorize(){
  const prior=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==key).reverse()
  if(!prior.length)return
  const priorPage=await (await caches.open(prior[0])).match(scope+'index.html')
  // An old 0.6/0.7 client cannot issue tickets. It still uses its existing update flow.
  if(!priorPage||!(await priorPage.text()).includes('name="chunjo-managed"'))return
  const tickets=await caches.open('chunjo-approval:'+scope)
  const ticket=await tickets.match(scope+'sw.js')
  if(!ticket)throw Error('Pobieranie wymaga potwierdzenia.')
  const grant=await ticket.json()
  if(grant.release!==release||grant.until<Date.now()||grant.until>Date.now()+120000)throw Error('Sprawdź wersję ponownie.')
  await tickets.delete(scope+'sw.js')
}
async function verify(repair,signal){
  const check=()=>{if(signal?.aborted)throw Error('Przerwano pobieranie')}
  // Reuse only a byte-verified, same-scope response from the previous release.
  const prior=signal?(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==key).reverse():[]
  const previous=prior.length?await caches.open(prior[0]):null
  const cache=await caches.open(key)
  let done=0,bytes=0
  for(const f of files){
    check()
    const href=url(f)
    if(!await intact(await cache.match(href),f)){
      if(!repair)throw Error(f.path)
      const old=previous&&await previous.match(href)
      const r=old&&await intact(old.clone(),f)?old:await fetch(href,{cache:'no-store',redirect:'error',signal})
      check()
      if(!await intact(r.clone(),f))throw Error(f.path)
      await cache.put(href,r)
      if(!await intact(await cache.match(href),f))throw Error(f.path)
    }
    check()
    bytes+=f.size
    await notify({op:'progress',done:++done,bytes})
  }
}
self.addEventListener('install',event=>{
  installer=new AbortController()
  event.waitUntil(authorize().then(()=>verify(true,installer.signal).catch(async error=>{
    await caches.delete(key)
    await notify({op:'failed',issue:error.message})
    throw error
  })).finally(()=>{installer=null}))
})
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await verify(false)
  await self.clients.claim()
  // Keep the preceding release until a later successful activation.
  const old=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==key)
  for(const k of old.slice(0,-1))await caches.delete(k)
})()))
self.addEventListener('message',event=>{
  if(event.data?.op==='cancel'&&installer){installer.abort();return}
  if(event.data?.op==='inventory'&&event.ports[0]){
    event.ports[0].postMessage({ok:true,release,hashes:files.map(f=>f.hash)})
    return
  }
  if(!['check','repair'].includes(event.data?.op)||!event.ports[0])return
  const reply=event.ports[0]
  event.waitUntil((async()=>{
    try{
      await verify(event.data.op==='repair')
      reply.postMessage({ok:true,release,size,count:files.length})
    }catch(error){reply.postMessage({ok:false,release,issue:error.message})}
  })())
})
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method!=='GET'||!req.url.startsWith(scope))return
  if(req.url===scope+'sw.js'&&req.headers.get('X-Chunjo-Check')==='1'){
    event.respondWith(fetch(req,{cache:'no-store',redirect:'error'}))
    return
  }
  event.respondWith((async()=>{
    const cache=await caches.open(key)
    const page=req.mode==='navigate'
    const address=page?new URL('index.html',scope).href:req.url
    if(page){
      for(const f of files.filter(x=>/\.(html|css|js)$/.test(x.path))){
        if(!await intact(await cache.match(url(f)),f)){
          return new Response(`<!doctype html><html lang="pl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:#211e1a;color:#ffe1a0;font:18px system-ui;padding:15vh 6%"><h2>Chunjo Chronicles</h2><p>Pakiet jest niepełny. Połącz się z siecią, by naprawić pliki gry. Postacie pozostają w oddzielnej bazie.</p><button style="font:inherit;padding:12px">Napraw pakiet</button><p id="msg"></p><script>document.querySelector("button").onclick=async()=>{const c=new MessageChannel();c.port1.onmessage=e=>{if(e.data.ok)location.reload();else document.getElementById("msg").textContent="Naprawa nie powiodła się. Sprawdź połączenie i wolne miejsce."};(await navigator.serviceWorker.ready).active.postMessage({op:"repair"},[c.port2])}</script></body></html>`,{headers:{'Content-Type':'text/html;charset=UTF-8'}})
        }
      }
    }
    const found=await cache.match(address)
    if(found)return found
    await notify({op:'missing'})
    return new Response('Brak zasobu lokalnego',{status:503})
  })())
})
