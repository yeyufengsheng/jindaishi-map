// Static atlas only. Paths are relative to the actual registration (including a Pages subpath).
'use strict'
const VERSION="0544942801add",FILES=["./app-a0d737b621228.js","./core-eb98d4b95b369.json","./core-b8c91dd553d1a.json","./core-62ddaa101d915.json","./core-ab2d555fab26a.json","./preview-cb858f65b83ba.webp","./book-85897c46a0bd1.json","./book-c7704ada4de0d.json","./book-f091f904eab24.json","./portrait-84bd68ecae412.jpg","./portrait-1232415df1871.jpg","./portrait-b8bd150f8a5b9.jpg","./portrait-428743a5fe772.jpg","./portrait-68fd88a971d53.jpg","./portrait-817290c03c4eb.jpg","./portrait-8fdef7936e56c.jpg","./portrait-e5fd250109210.jpg","./portrait-f1384b93a353f.jpg","./portrait-0becb8a8f527e.jpg","./portrait-8b3f5d95cd21c.jpg","./portrait-0bac6fc48c52b.jpg","./portrait-e503bde5b0bef.jpg","./portrait-81885b86974d7.jpg","./portrait-b5272feefe6d0.jpg","./portrait-80ff0c5093666.jpg","./portrait-8a08946eb4aee.jpg","./portrait-f090f3142a182.jpg","./portrait-147328d871d07.jpg","./portrait-585918b75ff00.jpg","./portrait-8c28e3bda33b2.jpg","./portrait-d8b7882a479a6.jpg","./portrait-f761370d85557.jpg","./portrait-dd4f48508850c.jpg","./portrait-40464642c02d2.jpg","./portrait-ea2d20ba1261a.jpg","./portrait-74bc22ce7ba91.jpg","./portrait-21df1cfd8c1c6.jpg","./portrait-9916ffaf7b38a.jpg","./portrait-58ff3f6cae4f1.jpg","./portrait-120650fad55b2.jpg","./portrait-e07965be4fc6d.jpg","./portrait-6f413f0557390.jpg","./portrait-89c6971a33c3b.jpg","./portrait-b5a73d52f9eda.jpg","./portrait-16b7b14cae109.jpg","./portrait-fb9d193525a9d.jpg","./portrait-bcd55ca079668.jpg","./portrait-7addee48e29fc.jpg","./portrait-aef39f5721a31.jpg","./portrait-041dc61dbb255.jpg","./portrait-e6795c323ed71.jpg","./portrait-83fdaeda075bc.jpg","./portrait-63fa88e00b40b.jpg","./portrait-df60b34c89ad8.jpg","./portrait-0c34091d87e13.jpg","./portrait-cc5dc838d1933.jpg","./portrait-fb73f571355f7.jpg","./portrait-03b8a4004169a.jpg","./portrait-3e381603e4a6b.jpg","./height-e26ddb6f10fb3.json","./height-4c98441fb1368.json","./height-e87214b016594.json","./map-f45834e20a943.webp","./map-a5072c7c118ba.webp","./map-2772575644dae.webp","./map-0602b7c32ba5f.webp","./map-bcf58435b13b8.webp","./map-e90ead68b9283.webp","./map-721dcb2473000.webp","./map-c0358ffeccaac.webp","./map-22287db63a7a8.webp","./map-96b8b90c15f77.webp","./map-a3c645823747c.webp","./map-c21cd405242f8.webp","./map-352f0c5b95670.webp","./map-6a9d8337b6a8d.webp","./map-0b5e13638a49b.webp","./map-543fa630e94eb.webp","./map-b637dd8b48c44.webp","./map-0d281a1c8a19e.webp","./map-b37075af83441.webp","./map-beac8e151543e.webp","./map-2301118462cfe.webp","./map-bcea8c27cc966.webp","./map-56e59f4dd6a64.webp","./map-dd825d795e714.webp","./map-ed0c4f65d2e23.webp","./map-64ae6ba8f0b59.webp","./map-9d0bd32c99b42.webp","./map-e34d12bfef990.webp","./map-0e955fb650319.webp","./map-ad901b441d8c7.webp","./map-468afea9d059e.webp","./map-7aa9cfd9a1cee.webp","./map-ca21da3822200.webp","./map-f06c9769a0ad4.webp","./map-11d1387060ae5.webp","./map-70886601cf550.webp","./map-571e4694ff453.webp","./map-879e222954b16.webp","./map-c48053a54eb9e.webp","./map-9211e327483a8.webp","./map-778f076450dff.webp","./map-92e7228fb4dae.webp","./map-392c29ac91d2c.webp","./map-5b2916883238d.webp","./map-1d3b6a3363557.webp","./map-a2397241104e0.webp","./map-23a977dbb6daa.webp","./map-7666635d1b340.webp","./map-c22f24a32e2e5.webp","./map-30370c651c4f4.webp","./map-a8031454e7941.webp","./map-7de5bc89adb39.webp","./font-1f4db3ac1b5e0.woff2","./font-fc20ccbb038b7.woff2"]
const ROOT=new URL(self.registration.scope),HOME=ROOT.href,INDEX=new URL('index.html',ROOT).href
const PREFIX='atlas351:'+ROOT.pathname,DATA=PREFIX+':files',PAGE=PREFIX+':home:'+VERSION
const local=u=>u.origin===ROOT.origin&&!u.search&&!u.hash&&!u.username&&!u.password&&
 u.pathname.startsWith(ROOT.pathname)&&/^[\w.-]+$/.test(u.pathname.slice(ROOT.pathname.length))
const assets=new Set(FILES.map(name=>new URL(name,ROOT)).filter(local).map(u=>u.href))
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const inflight=new Map()
let running=null,completed=false,againAt=0

// Never store a personal navigation, a redirect, an error page, a partial file or an off-site response.
async function download(url,page,retry,installing=false){
 const controller=new AbortController()
 const timer=setTimeout(()=>controller.abort(),page?22000:45000)
 try{
  const r=await fetch(url,{mode:'same-origin',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',
   cache:retry?'reload':page?'no-cache':'force-cache',signal:controller.signal})
  if(r.status!==200||r.redirected||r.url!==url||r.headers.has('content-range'))throw Error('Unexpected response')
  if(page){
   const html=await r.clone().text()
   const tag=html.match(/<meta\s+name=["']atlas-version["']\s+content=["']([^"']+)["']/i)
   if(!tag)throw Error('Missing atlas version')
   // A newer deployment can be served, but only its own worker may store its document.
   if(tag[1]!==VERSION){
    if(installing)throw Error('Version changed')
    return r
   }
  }else if(/text\/html|application\/xhtml/i.test(r.headers.get('content-type')||''))throw Error('Missing file')
  const cache=await caches.open(page?PAGE:DATA)
  await cache.put(url,r.clone())
  return r
 }finally{clearTimeout(timer)}
}
async function retrying(url,page){
 for(let i=0;;i++){
  try{return await download(url,page,i>0,page)}
  catch(e){if(i>=2)throw e;await delay(800*(i+1))}
 }
}
function asset(url){
 if(!inflight.has(url)){
  const task=caches.open(DATA).then(async c=>await c.match(url)||retrying(url,false))
  inflight.set(url,task.finally(()=>inflight.delete(url)))
 }
 return inflight.get(url)
}
async function status(){
 const [cache,home]=await Promise.all([caches.open(DATA),caches.open(PAGE)])
 const keys=new Set((await cache.keys()).map(r=>r.url))
 const total=assets.size,cached=[...assets].filter(url=>keys.has(url)).length
 const page=!!(await home.match(HOME))
 return {type:'atlas-cache-status',version:VERSION,total,cached,missing:total-cached,home:page,complete:page&&total===cached,busy:!!running}
}
function warm(force=false){
 if(running)return running
 if(!force&&(completed||Date.now()<againAt))return Promise.resolve()
 running=(async()=>{
  const pending=[...assets].values()
  async function worker(){
   for(const url of pending){try{await asset(url)}catch{/* A single failure must not strand the remaining files. */}}
  }
  await Promise.all([worker(),worker(),worker()])
  completed=(await status()).complete
 })().catch(()=>{completed=false}).finally(()=>{running=null;againAt=Date.now()+60000})
 return running
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const home=await caches.open(PAGE)
 if(!await home.match(HOME)){
  await retrying(HOME,true)
  if(!await home.match(HOME))throw Error('The matching atlas is not available yet')
 }
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 // An extendable message keeps downloads alive without blocking the activation fetch queue.
 warm()
 self.registration.active?.postMessage({type:'atlas-cache-warm'})
})()))
self.addEventListener('message',event=>{
 const type=event.data?.type
 if(type!=='atlas-cache-warm'&&type!=='atlas-cache-status')return
 event.waitUntil((async()=>{
  if(type==='atlas-cache-warm')await warm(true)
  const reply=event.ports?.[0]||event.source
  if(reply&&!('scriptURL' in reply))reply.postMessage(await status())
 })())
})
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||req.headers.has('authorization')||req.headers.has('range'))return
 const url=new URL(req.url)
 if(req.mode==='navigate'){
  url.hash=''
  if(url.href!==HOME&&url.href!==INDEX)return
  const live=download(HOME,true,false).catch(()=>null)
  event.waitUntil(live.then(()=>warm()))
  event.respondWith((async()=>{
   const saved=await caches.match(HOME,{cacheName:PAGE})
   const fresh=await (saved?Promise.race([live,delay(2500)]):live)
   return fresh||saved||fetch(req)
  })())
  return
 }
 if(!local(url))return
 if(assets.has(url.href)){
  // A foreground read cannot wait for a background retry or a full Cache.put.
  // The browser streams misses to the page. warm() still fills the offline copy.
  event.respondWith(caches.match(url.href,{cacheName:DATA}).catch(()=>null).then(r=>r||fetch(req)))
  return
 }
 // Existing tabs can still reference a previous hash. Keep immutable shared files across upgrades.
 if(/[a-f0-9]{10,}\./i.test(url.pathname)){
  event.respondWith(caches.match(url.href,{cacheName:DATA}).then(r=>r||fetch(req)))
 }
})
