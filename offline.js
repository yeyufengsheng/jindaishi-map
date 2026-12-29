// Anonymous, hash-checked reads from copies of the same public release.
// Both pages remain independent. Only the static filename can leave the origin.
function atlasNetwork(root,manifest){
 const sites=['https://jindaishi-map.pages.dev/','https://yeyufengsheng.github.io/jindaishi-map/']
 const raw='https://raw.githubusercontent.com/yeyufengsheng/jindaishi-map/main/'
 const origins=sites.includes(root.href)&&globalThis.crypto?.subtle?[root.href,...sites.filter(x=>x!==root.href),raw]:[root.href]
 let best=root.href
 const alternate=sites.find(x=>x!==root.href)
 const storeName='atlas351:'+root.pathname+':files'
 const saved=async url=>{try{return await caches.match(url,{cacheName:storeName})}catch{return null}}
 const save=async(url,response)=>{try{await (await caches.open(storeName)).put(url,response)}catch{}}
 async function read(name,{fresh=false,progress,slow=false,retain=false,cacheFirst=false}={}){
  if(!Object.prototype.hasOwnProperty.call(manifest,name)||!/^\.\/[\w-]+\.[a-z0-9]+$/.test(name))throw Error('Non-release file')
  const [length,hash]=manifest[name],local=new URL(name,root).href
  const options=[best,...origins.filter(x=>x!==best)]
  let high=0
  function count(n){if(n>high&&n<=length){high=n;progress?.(n)}}
  async function verified(response,touch){
   if(response.status!==200||response.headers.has('content-range')||/html/i.test(response.headers.get('content-type')||''))throw Error('Invalid response')
   let bytes
   if(response.body?.getReader){
    const reader=response.body.getReader()
    bytes=new Uint8Array(length)
    let i=0
    for(;;){
     const {value,done}=await reader.read()
     if(done)break
     bytes.set(value,i);i+=value.length;touch?.();count(Math.min(i,length-1))
    }
    if(i!==length)throw Error('Short response')
   }else bytes=new Uint8Array(await response.arrayBuffer())
   if(bytes.length!==length)throw Error('Size mismatch')
   if(globalThis.crypto?.subtle){
    const digest=await crypto.subtle.digest('SHA-256',bytes)
    if(btoa(String.fromCharCode(...new Uint8Array(digest)))!==hash)throw Error('Content mismatch')
   }
   count(length)
   return bytes
  }
  if(cacheFirst&&!fresh){
   const prior=await saved(local)
   if(prior)try{return await verified(prior)}catch{fresh=true}
  }
  const abort=new AbortController()
  let timer
  const stagger=slow?6000:1800
  const winner=await new Promise((resolve,reject)=>{
   let next=0,active=0,ended=false
   function launch(){
    if(ended||next>=options.length)return
    const base=options[next++]
    active++
    if(next<options.length){clearTimeout(timer);timer=setTimeout(launch,stagger)}
    const stop=new AbortController(),cancel=()=>stop.abort()
    abort.signal.addEventListener('abort',cancel,{once:true})
    // Slow is different from stalled. A progressing transfer keeps its slot.
    const idle=slow?45000:length>350000?18000:10000
    let timeout=setTimeout(cancel,idle)
    const touch=()=>{
     clearTimeout(timeout);timeout=setTimeout(cancel,idle)
     if(!ended&&next<options.length){clearTimeout(timer);timer=setTimeout(launch,slow?6500:3200)}
    }
    fetch(new URL(name,base),{signal:stop.signal,mode:'cors',credentials:'omit',redirect:'error',
     referrerPolicy:'no-referrer',cache:fresh?'reload':'force-cache'})
     .then(r=>verified(r,touch)).then(bytes=>{
      if(!ended){ended=true;best=base;resolve(bytes)}
     }).catch(()=>{
      active--
      if(ended)return
      if(next<options.length)launch()
      else if(!active)reject(Error('No complete copy'))
     }).finally(()=>{clearTimeout(timeout);abort.signal.removeEventListener('abort',cancel)})
   }
   launch()
  }).finally(()=>{clearTimeout(timer);abort.abort()})
  if(retain){
   const type=({js:'application/javascript',json:'application/json',jpg:'image/jpeg',webp:'image/webp',woff2:'font/woff2'})[name.split('.').pop()]
   save(local,new Response(winner,{headers:{'Content-Type':type}}))
  }
  return winner
 }
 return {read,alternate:origins.length>1?alternate:null}
}

// Static atlas only. Paths are relative to the actual registration (including a Pages subpath).
'use strict'
const VERSION="2a6d93d7f0599",FILES=["./app-90b380cb383af.js","./core-5c6f80aa241d2.json","./core-b348aa7cf77b8.json","./core-8abc500e1bc9a.json","./core-495da1d18fdaa.json","./core-d377b98d57d82.json","./core-4e2bedc1fa1c1.json","./core-34952e5c97278.json","./core-9faab06ef6e5e.json","./core-342cb1947b82e.json","./core-78c9bdb8119d6.json","./core-cfbc9d479fa08.json","./core-ff15acd551ff6.json","./core-e23541c1c6dda.json","./core-5719a6f0679c1.json","./core-2045191f5993e.json","./core-23c812b8ccfff.json","./core-84274bc0f9ccc.json","./core-86acaf56d64fa.json","./core-8c288f0ca399f.json","./core-c50715596d213.json","./preview-cb858f65b83ba.webp","./book-85897c46a0bd1.json","./book-c7704ada4de0d.json","./book-f091f904eab24.json","./portrait-84bd68ecae412.jpg","./portrait-1232415df1871.jpg","./portrait-b8bd150f8a5b9.jpg","./portrait-428743a5fe772.jpg","./portrait-68fd88a971d53.jpg","./portrait-817290c03c4eb.jpg","./portrait-8fdef7936e56c.jpg","./portrait-e5fd250109210.jpg","./portrait-f1384b93a353f.jpg","./portrait-0becb8a8f527e.jpg","./portrait-8b3f5d95cd21c.jpg","./portrait-0bac6fc48c52b.jpg","./portrait-e503bde5b0bef.jpg","./portrait-81885b86974d7.jpg","./portrait-b5272feefe6d0.jpg","./portrait-80ff0c5093666.jpg","./portrait-8a08946eb4aee.jpg","./portrait-f090f3142a182.jpg","./portrait-147328d871d07.jpg","./portrait-585918b75ff00.jpg","./portrait-8c28e3bda33b2.jpg","./portrait-d8b7882a479a6.jpg","./portrait-f761370d85557.jpg","./portrait-dd4f48508850c.jpg","./portrait-40464642c02d2.jpg","./portrait-ea2d20ba1261a.jpg","./portrait-74bc22ce7ba91.jpg","./portrait-21df1cfd8c1c6.jpg","./portrait-9916ffaf7b38a.jpg","./portrait-58ff3f6cae4f1.jpg","./portrait-120650fad55b2.jpg","./portrait-e07965be4fc6d.jpg","./portrait-6f413f0557390.jpg","./portrait-89c6971a33c3b.jpg","./portrait-b5a73d52f9eda.jpg","./portrait-16b7b14cae109.jpg","./portrait-fb9d193525a9d.jpg","./portrait-bcd55ca079668.jpg","./portrait-7addee48e29fc.jpg","./portrait-aef39f5721a31.jpg","./portrait-041dc61dbb255.jpg","./portrait-e6795c323ed71.jpg","./portrait-83fdaeda075bc.jpg","./portrait-63fa88e00b40b.jpg","./portrait-df60b34c89ad8.jpg","./portrait-0c34091d87e13.jpg","./portrait-cc5dc838d1933.jpg","./portrait-fb73f571355f7.jpg","./portrait-03b8a4004169a.jpg","./portrait-3e381603e4a6b.jpg","./height-e26ddb6f10fb3.json","./height-4c98441fb1368.json","./height-e87214b016594.json","./map-f45834e20a943.webp","./map-a5072c7c118ba.webp","./map-2772575644dae.webp","./map-0602b7c32ba5f.webp","./map-bcf58435b13b8.webp","./map-e90ead68b9283.webp","./map-721dcb2473000.webp","./map-c0358ffeccaac.webp","./map-22287db63a7a8.webp","./map-96b8b90c15f77.webp","./map-a3c645823747c.webp","./map-c21cd405242f8.webp","./map-352f0c5b95670.webp","./map-6a9d8337b6a8d.webp","./map-0b5e13638a49b.webp","./map-543fa630e94eb.webp","./map-b637dd8b48c44.webp","./map-0d281a1c8a19e.webp","./map-b37075af83441.webp","./map-beac8e151543e.webp","./map-2301118462cfe.webp","./map-bcea8c27cc966.webp","./map-56e59f4dd6a64.webp","./map-dd825d795e714.webp","./map-ed0c4f65d2e23.webp","./map-64ae6ba8f0b59.webp","./map-9d0bd32c99b42.webp","./map-e34d12bfef990.webp","./map-0e955fb650319.webp","./map-ad901b441d8c7.webp","./map-468afea9d059e.webp","./map-7aa9cfd9a1cee.webp","./map-ca21da3822200.webp","./map-f06c9769a0ad4.webp","./map-11d1387060ae5.webp","./map-70886601cf550.webp","./map-571e4694ff453.webp","./map-879e222954b16.webp","./map-c48053a54eb9e.webp","./map-9211e327483a8.webp","./map-778f076450dff.webp","./map-92e7228fb4dae.webp","./map-392c29ac91d2c.webp","./map-5b2916883238d.webp","./map-1d3b6a3363557.webp","./map-a2397241104e0.webp","./map-23a977dbb6daa.webp","./map-7666635d1b340.webp","./map-c22f24a32e2e5.webp","./map-30370c651c4f4.webp","./map-a8031454e7941.webp","./map-7de5bc89adb39.webp","./font-1f4db3ac1b5e0.woff2","./font-fc20ccbb038b7.woff2"]
const ROOT=new URL(self.registration.scope),HOME=ROOT.href,INDEX=new URL('index.html',ROOT).href
const PREFIX='atlas351:'+ROOT.pathname,DATA=PREFIX+':files',PAGE=PREFIX+':home:'+VERSION
const net=atlasNetwork(ROOT,{"./portrait-84bd68ecae412.jpg":[22568,"hL1o7K5BLTpymoPuNc2y9CPqb0wfWZl80rNADpYn+JI="],"./portrait-1232415df1871.jpg":[21940,"EjJBXfGHHoZj4jCqsIBNF3iwSa40xrmGFhQA33/K1qs="],"./portrait-b8bd150f8a5b9.jpg":[17294,"uL0VD4pbkBoM716jwmIpwdnrUYoLNDG52gZ7kRrgI+g="],"./portrait-428743a5fe772.jpg":[18650,"QodDpf53LBXPnRZ318nDr6Z9gcTx5KYTPnpE4enx3S4="],"./portrait-68fd88a971d53.jpg":[26338,"aP2IqXHVMlsWARMqmTnBtCjysXMo+5TIpgkZ8gCUWWo="],"./portrait-817290c03c4eb.jpg":[23682,"gXKQwDxOvRIO1DbLoPe0apmA8yZ4NnUbv+SIH64Fm5o="],"./portrait-8fdef7936e56c.jpg":[22874,"j973k25WyljbBYPAFQR7guJxVznTLdAUV5axar2nRBQ="],"./portrait-e5fd250109210.jpg":[23775,"5f0lAQkhBLfdxNnH4PRaoQhCFFsdT/zqw7LyTVlePAc="],"./portrait-f1384b93a353f.jpg":[15378,"8ThLk6NT8fhCQADkao6ZPPug71hVbPAS8HQmjIvAGSk="],"./portrait-0becb8a8f527e.jpg":[20539,"C+y4qPUn6hm3q4hjMXUY6zediUh9XQOIwclgRDdgqP4="],"./portrait-8b3f5d95cd21c.jpg":[17876,"iz9dlc0hxPOthM+sb0WGFM6zBWN2ofhZcMVR6u4gDK0="],"./portrait-0bac6fc48c52b.jpg":[24565,"C6xvxIxStTsVC4UcaC4cyDnmRto4MxMOICWxB/55ZDw="],"./portrait-e503bde5b0bef.jpg":[20429,"5QO95bC++qwKb+gU2AyeFoUgbbuWAC/Z0da3gB5VEhw="],"./portrait-81885b86974d7.jpg":[16725,"gYhbhpdNeId2Q9hs6P2FyTLteG+TyNaQSPmIhP19hMc="],"./portrait-b5272feefe6d0.jpg":[23551,"tScv7v5tDVdKbQc5wuknvWOtKs/lKhc2wLxCTAFU6+8="],"./portrait-80ff0c5093666.jpg":[32617,"gP8MUJNmbTov3JqgPhbzQqsuTmW4ec5n9wDass2D+90="],"./portrait-8a08946eb4aee.jpg":[16596,"igiUbrSu7gxHjj1EnmHPz0vXGyBD9HOPaQ56i8LOW6s="],"./portrait-f090f3142a182.jpg":[28637,"8JDzFCoYLUO7bhW7uaOvYnztj+/jFybCXn2n3XU3xyY="],"./portrait-147328d871d07.jpg":[16781,"FHMo2HHQfm3c5W/xfdOj2v+hcy8SgAlGNTuoyyBmN/0="],"./portrait-585918b75ff00.jpg":[20150,"WFkYt1/wDYSl6MHD8aSbsGnT/LbOn/9X0JA3TcAN3xI="],"./portrait-8c28e3bda33b2.jpg":[17612,"jCjjvaM7IzRYsXNTU0lDU5o0ppBHfe2To+z4AI00kHo="],"./portrait-d8b7882a479a6.jpg":[21148,"2LeIKkeaZS37YGfr7kBYPqlWV1f6qF9zdw1IA+/dXv0="],"./portrait-f761370d85557.jpg":[17839,"92E3DYVVfyLykZ9zzFVm/dkzTu+zc11MIogNHwzOTSk="],"./portrait-dd4f48508850c.jpg":[27674,"3U9IUIhQyb8028F3+BeGwhrE8E0J8sdkA/zmCol1Fac="],"./portrait-40464642c02d2.jpg":[43780,"QEZGQsAtIWZApAURhFS4iuTMVD6qw5aRv63njxQvKTA="],"./portrait-ea2d20ba1261a.jpg":[17311,"6i0guhJhpDX0m3g8tRkMPD+AjkcaHHeCjqyunLf8x18="],"./portrait-74bc22ce7ba91.jpg":[29656,"dLwiznupEwziiIGRHTj6xu0L35qoQ2T//mKfYnglPH8="],"./portrait-21df1cfd8c1c6.jpg":[33585,"Id8c/YwcbMvyqSBp2YQPFH0K5KAgeIvYo0S89URbNn8="],"./portrait-9916ffaf7b38a.jpg":[23070,"mRb/r3s4rw3LjWdek+C2SWI44sZfHsfWNjegxMDmR4w="],"./portrait-58ff3f6cae4f1.jpg":[21720,"WP8/bK5PGER+Z//Rml1Y2kCzsZiYkMTZTcpVy2uM9TE="],"./portrait-120650fad55b2.jpg":[17150,"EgZQ+tVbLHv/W1qBsH0t27y3DsJIEkB80coICxTLGBE="],"./portrait-e07965be4fc6d.jpg":[30016,"4Hllvk/G0EUTxEEMXLpenmXt+Nf48Y9UEq4o+Hip6JU="],"./portrait-6f413f0557390.jpg":[32383,"b0E/BVc5CbCslfQDA64sqMOSJCEAwiqGEdejZL8DQyM="],"./portrait-89c6971a33c3b.jpg":[16997,"icaXGjPDtf/d53BwvJ3X9+FJSEfc35YfEpl+9k8OctQ="],"./portrait-b5a73d52f9eda.jpg":[28894,"tac9Uvntqamg+SPGEkUby+uUZjd3vzk81dMDTirdE20="],"./portrait-16b7b14cae109.jpg":[32932,"FrexTK4QnXiYUnGTjzik5DtPNGQd1VNlGBRu1MObu3w="],"./portrait-fb9d193525a9d.jpg":[18167,"+50ZNSWp0b5oFtT4dnPqEn6hFEDHwbDrUGtU/GTqvtQ="],"./portrait-bcd55ca079668.jpg":[32555,"vNVcoHlmjXHscytV+nSDTCTfAJ+X7oPUlmqgKqHnYEI="],"./portrait-7addee48e29fc.jpg":[18582,"et3uSOKfwAeYquNye/oiPSawUHLmUoGpr3G3aMjteJQ="],"./portrait-aef39f5721a31.jpg":[21240,"rvOfVyGjE8Mr7SQmKfrfciNAFBX3AQHNGjnHc4f7gZQ="],"./portrait-041dc61dbb255.jpg":[16576,"BB3GHbslWYs5996uNFYnvvlDV84tQYf+WhRVudvWxN8="],"./portrait-e6795c323ed71.jpg":[18818,"5nlcMj7XHvz3slATCwspedYzPsAldt69YKuORa2gu08="],"./portrait-83fdaeda075bc.jpg":[29810,"g/2u2gdbxWHpDVFxk0p0RozYFb3Bs+qLW2NY82mNUQU="],"./portrait-63fa88e00b40b.jpg":[24510,"Y/qI4AtAsvY0oA9Uj41xO/Xs1/Wq9EeQiOOQnq3C6ZY="],"./portrait-df60b34c89ad8.jpg":[27440,"32CzTImticAN6cEykMKVoe3FyuEWrQylXnAmI23Zh9I="],"./portrait-0c34091d87e13.jpg":[22224,"DDQJHYfhOCqJ0iOtPOoEmUkxDtohUJrk7QZU3mjcePY="],"./portrait-cc5dc838d1933.jpg":[22329,"zF3IONGTMOdeBSH4ozKvnnYwhLpz4EPvxb3P8zV9UM8="],"./portrait-fb73f571355f7.jpg":[21148,"+3P1cTVfeDeVlF6ch9PEPGcgXQ8YL7xtuy1zl5Wb7NE="],"./portrait-03b8a4004169a.jpg":[40102,"A7ikAEFppR4Jxv5UCpw5+2u2TzU2NS9u5hMcALxhTE0="],"./portrait-3e381603e4a6b.jpg":[52688,"PjgWA+SmuMXMqb9lOArAXc/Os/sSm3D8Jdw0iwgiN/A="],"./book-85897c46a0bd1.json":[560011,"hYl8RqC9HLqaRVeD+n0aU698t1z5f18kPTcy5ykHq6k="],"./book-c7704ada4de0d.json":[560011,"x3BK2k3g3AhA6nYU/mQ1hl5am8WwoPMgYz9kAEvwEaE="],"./book-f091f904eab24.json":[27823,"8JH5BOqyQ15HeBBzvNN6LQBfqbG2FWour0lfhMx85v4="],"./height-e26ddb6f10fb3.json":[207523,"4m3bbxD7Onk1bmUeEQcsq/8PC8v1/EFb11HtG5h363o="],"./height-4c98441fb1368.json":[560011,"TJhEH7E2jBmPMW5idgcs87+RMyIkWopj1jUjKBS1Xzw="],"./height-e87214b016594.json":[424819,"6HIUsBZZRhQyjnKAkGwzSh8JI4kfviN9R2MGz2tVAvM="],"./preview-cb858f65b83ba.webp":[100382,"y4WPZbg7pROTEyoCL/n5AVCbEnCovmbv7/CGtHBvVY0="],"./map-f45834e20a943.webp":[30328,"9Fg04gqUM/XEnT86kkHPX4Kc6AkuVHQWNzfqOMO6S58="],"./map-a5072c7c118ba.webp":[41982,"pQcsfBGLoEkXxjX3X8x5TtnUhdV+lLhiDSALggLmPcg="],"./map-2772575644dae.webp":[80186,"J3JXVkTa47syN/xQ6+LmebBCYsS7Wvsi3C0KfsO4uhs="],"./map-0602b7c32ba5f.webp":[126912,"BgK3wyul+IGhXJ1YkQyRpHlpj/tH4uEauZLnKjBiHl0="],"./map-bcf58435b13b8.webp":[209622,"vPWENbE7jIU/uodnQgRBIARyuEqd5OHfJmO8gAiIsYM="],"./map-e90ead68b9283.webp":[296402,"6Q6taLkoMC5QHk/Q154nLLBpZ9lXSgL73R5UksWNJto="],"./map-721dcb2473000.webp":[131358,"ch3LJHMABpKaG4f9uML+AznRDmBTe2Dq+13EQ7Pu5/s="],"./map-c0358ffeccaac.webp":[214546,"wDWP/syqwpwuAo7JhDxvcu9qQPGe8Gx7DudUhGuOFqg="],"./map-22287db63a7a8.webp":[15314,"Iih9tjp6hLvt2elUfV8mverIE6gJs38I+td2UHUL+eI="],"./map-96b8b90c15f77.webp":[19218,"lri5DBX3fNWb6IVUjXeqCOtBOOa+znlOmRGWkMmg33M="],"./map-a3c645823747c.webp":[137702,"o8ZFgjdHwLDCGVWYq9+th8dYDvXFTul7rJykRjCuHJQ="],"./map-c21cd405242f8.webp":[217164,"whzUBSQvhDBVeqNh/m4uxCGMRusNEqQHP8rU+E8qgpQ="],"./map-352f0c5b95670.webp":[15838,"NS8MW5VnD5gr5yPh5Tyt9jdeqhabWvlPOAdP7D24SpU="],"./map-6a9d8337b6a8d.webp":[20286,"ap2DN7ao2WTbHraa+FbxNZ2Ei6wgHmtKGmtjuHLUFF8="],"./map-0b5e13638a49b.webp":[89592,"C14TY4pJt/jPiNrXRyNVjch2tDMG+HvGDOTnuT27JtQ="],"./map-543fa630e94eb.webp":[128082,"VD+mMOlOvAsfZM9fJxLlIPZzswm8NIycj3Ba3Q0P3pc="],"./map-b637dd8b48c44.webp":[66816,"tjfdi0jERaNfBB4f78GlmwzmAXI/rOmbNA9yiY+Tq5g="],"./map-0d281a1c8a19e.webp":[107158,"DSgaHIoZ7AT1+NauFgi4jqUd7U58f1GFeLX0MTw2Kl4="],"./map-b37075af83441.webp":[117066,"s3B1r4NEHVmoiagaXdm0mmrCOZohmeEdCPV8KVFA86I="],"./map-beac8e151543e.webp":[174784,"vqyOFRVD4fhd/XQGeAeD/IqLJs/4hMrc2Jd2NHNBCrY="],"./map-2301118462cfe.webp":[72534,"IwERhGLP4XG54SBjWEuVFKLIbx9FntJhI6NwHJAOQKo="],"./map-bcea8c27cc966.webp":[112886,"vOqMJ8yWaIaiXkKo9rKan1GOptcol+51nnfkFEL7mVQ="],"./map-56e59f4dd6a64.webp":[165328,"VuWfTdamSgIskIQ9kSpyziPTveY4CjREfQXnLLyJ/xo="],"./map-dd825d795e714.webp":[236056,"3YJdeV5xSq0pxQb+3DkpORSA1FOUph6amOa3WGTV+io="],"./map-ed0c4f65d2e23.webp":[107998,"7QxPZdLiNnecpwoWTripMcc9fMvx3sfe5JoIchCIju4="],"./map-64ae6ba8f0b59.webp":[161266,"ZK5rqPC1n+8V6Fpbs/RLVTB+/vFBO4g3JB51ElEu4BI="],"./map-9d0bd32c99b42.webp":[20476,"nQvTLJm0IrDmTaEhp9k5eLiW3PagenH47sNCys34cwc="],"./map-e34d12bfef990.webp":[30108,"400Sv++ZDfIJtqjXhkV5JVrSyPkZWjzn54oWKGu5dDM="],"./map-0e955fb650319.webp":[201766,"DpVftlAxn6z73fJn6cKG9FC+RD0EjvOXIUx5KFprnCo="],"./map-ad901b441d8c7.webp":[293360,"rZAbRB2MdHZ70mccWj/Gzzjx7JEDCyi+Tl3Fwvcrv5o="],"./map-468afea9d059e.webp":[202256,"Ror+qdBZ4wB3Q/8DTsyI9NwQbynbnPr5gCOLel1vcMw="],"./map-7aa9cfd9a1cee.webp":[289382,"eqnP2aHO5yX7Z5/CIcj2vrVIIvjQAG7DHGLVGUhWsZU="],"./map-ca21da3822200.webp":[138446,"yiHaOCIgBMOwt/sxuzBUzl8/92SSu/OXByxN48bHAyY="],"./map-f06c9769a0ad4.webp":[187400,"8GyXaaCtSFL2nOR9dEGuChTMisFQeYrlwXi0mPKmtdg="],"./map-11d1387060ae5.webp":[77068,"EdE4cGCuVgq0d3fjDw1lXbEvjxZ0WifvcJlLWcaizac="],"./map-70886601cf550.webp":[119508,"cIhmAc9VA2JpAGhLqHbg6u7h7xa7AqnkFkLq4+mhlcQ="],"./map-571e4694ff453.webp":[73672,"Vx5GlP9FNzrJya6nsE0pjiosdlwvHPDQg6QDY+WB7c8="],"./map-879e222954b16.webp":[121762,"h54iKVSxZv+fQZhWwdGvo7ngiw/IgovgGM9KegndEtY="],"./map-c48053a54eb9e.webp":[78196,"xIBTpU6553P79/DtGyFWW+9FMXdnp5+TzAidN1+dylE="],"./map-9211e327483a8.webp":[113064,"khHjJ0g6h+IblCVitTNQukB44/dHvdfpxn1VsxG6F54="],"./map-778f076450dff.webp":[141152,"d48HZFDf/Bi5SG3xrmDAf0T471H2w6qi0ANXgJeIAHg="],"./map-92e7228fb4dae.webp":[210018,"kucij7Ta7E6va6Xeipocxp6bhcL67cz9bGOsZJ2KpY0="],"./map-392c29ac91d2c.webp":[32964,"OSwprJHSy8k3Vb6yQavSUSSyCOaETWjDyn6agwBgsfU="],"./map-5b2916883238d.webp":[49902,"WykWiDI41vLN0GWbfwWkL02Q51Lb3RkFPAO9s8lNN0c="],"./map-1d3b6a3363557.webp":[49500,"HTtqM2NVd+wnXFSABVOV2SKPNqx3YQwED0+kRLPepjo="],"./map-a2397241104e0.webp":[71842,"ojlyQRBODG7oarIPAgYISvIgAVCwCqYUuX4kNbEbdgs="],"./map-23a977dbb6daa.webp":[1775388,"I6l327baqyuiJR2EGxG87YiHcXhuhyQ7HyyKUR7L/Ko="],"./map-7666635d1b340.webp":[2404714,"dmZjXRs0C0sZUNFUxsFnfVYHE+UDHtWTJI7gr86JEmQ="],"./map-c22f24a32e2e5.webp":[2824730,"wi8koy4uVLx+KqlQpOo6ph7eRkh8UpL0GXSJpJMjsO8="],"./map-30370c651c4f4.webp":[1498552,"MDcMZRxPSPtXyKSthXtmwxjpuO3WKPjYvwhPWX25gys="],"./map-a8031454e7941.webp":[1804710,"qAMUVOeUF+0NwQBFhxxiU9x/1VPC/NsjY1tRCKRuYEA="],"./map-7de5bc89adb39.webp":[1544080,"feW8ia2zlTBEnj1lVhIXMRrUvGnYAtbHlvJAnN5Z0yw="],"./core-5c6f80aa241d2.json":[88011,"XG+AqiQdLHwD94W7GlQNjCJSlDUVhUU/y89lSDdD2AY="],"./core-b348aa7cf77b8.json":[88011,"s0iqfPd7j4ubFj7MFBQEKoV/2YCz7HK8J0HX6h6hK14="],"./core-8abc500e1bc9a.json":[88011,"irxQDhvJoq9ntFv/srEK0JrKg9+G37ucfufRiFnz9bU="],"./core-495da1d18fdaa.json":[88011,"SV2h0Y/ap8GIvru3Wldy1RbIRowRBzPD4w65itKsV1I="],"./core-d377b98d57d82.json":[88011,"03e5jVfYJsL5Rn8uspW3AJXVb2UGCieSbC56jJ3GeIs="],"./core-4e2bedc1fa1c1.json":[88011,"TivtwfocFSUM3p4eTsrjOGbgz1owoU+p6dyHLCSIS+0="],"./core-34952e5c97278.json":[88011,"NJUuXJcngOtnuqL3HRJaMwvIQFmA3DLllSGj2cZRZhc="],"./core-9faab06ef6e5e.json":[88011,"n6qwbvbl7dXbBxRCLh7KR+ogEmUwARRdzdqq7vtKQk4="],"./core-342cb1947b82e.json":[88011,"NCyxlHuC6zPFQ9sPe9Bqe9rGHpnoM7z13Lyri4RgjN0="],"./core-78c9bdb8119d6.json":[88011,"eMm9uBGdb/Zo9BTedE27GOx7D/P3+DvGJJCYmkpkH44="],"./core-cfbc9d479fa08.json":[88011,"z7ydR5+gidKPKA3nkuAQHjFbfW5tVc/a0tdunF77b0s="],"./core-ff15acd551ff6.json":[88011,"/xWs1VH/bhxcLkNeppJMOvE9a+hHA8mhBezqDyDij/Q="],"./core-e23541c1c6dda.json":[88011,"4jVBwcbdpMcB3qgj1TpZPcmx76JFW2PoXjnrwhYyca0="],"./core-5719a6f0679c1.json":[88011,"Vxmm8GecEIy+ya/8qbehEcVWOJMoOa3bZxQTSxAWAY0="],"./core-2045191f5993e.json":[88011,"IEUZH1mT6CJUG1bqb3au5PgovX9HkuBoFpu2tnFX3kY="],"./core-23c812b8ccfff.json":[88011,"I8gSuMz/9//arcoeOrW35XljV5KH/dwjendYauI+ZD0="],"./core-84274bc0f9ccc.json":[88011,"hCdLwPnMwulwiK6enXTzsQFMySjVjuqx7E5sx0g+TOk="],"./core-86acaf56d64fa.json":[88011,"hqyvVtZPohPjwKRcNACWFzHTgPJTpKlfMdkPkP4wGjc="],"./core-8c288f0ca399f.json":[88011,"jCiPDKOZ+Ok3Qy7IQWfAQ3PyRUWuMss7swKNqoBYYmg="],"./core-c50715596d213.json":[87039,"xQcVWW0hPd8u7pJhd2TSqiMkNLRTfPOy/IvWXX83AVQ="],"./app-90b380cb383af.js":[529867,"kLOAyzg6/++c2UTis5DySZRFsDISwBaVvRe5tTUbJwc="],"./font-1f4db3ac1b5e0.woff2":[2224,"H02zrBteDXpl5+40IPDwFQRIuWuY2wbtxBnNdj7rQUs="],"./font-fc20ccbb038b7.woff2":[277352,"/CDMuwOLeCr7J2gD7fi5d28zcpOgJQHHOIGN0/bifNc="]})
const local=u=>u.origin===ROOT.origin&&!u.search&&!u.hash&&!u.username&&!u.password&&
 u.pathname.startsWith(ROOT.pathname)&&/^[\w.-]+$/.test(u.pathname.slice(ROOT.pathname.length))
const assets=new Set(FILES.map(name=>new URL(name,ROOT)).filter(local).map(u=>u.href))
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const inflight=new Map()
let running=null,completed=false,againAt=0

// Never store a personal navigation, a redirect, an error page, a partial file or an off-site response.
async function download(url,page,retry,installing=false){
 if(!page){
  const name='./'+new URL(url).pathname.slice(ROOT.pathname.length)
  const bytes=await net.read(name,{fresh:retry,slow:true})
  const type=({js:'application/javascript',json:'application/json',jpg:'image/jpeg',webp:'image/webp',woff2:'font/woff2'})[name.split('.').pop()]
  const r=new Response(bytes,{headers:{'Content-Type':type}})
  await (await caches.open(DATA)).put(url,r.clone())
  return r
 }
 const controller=new AbortController()
 const timer=setTimeout(()=>controller.abort(),30000)
 try{
  const r=await fetch(url,{mode:'same-origin',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',
   cache:retry?'reload':'no-cache',signal:controller.signal})
  if(r.status!==200||r.redirected||r.url!==url||r.headers.has('content-range'))throw Error('Unexpected response')
  const html=await r.clone().text()
  const tag=html.match(/<meta\s+name=["']atlas-version["']\s+content=["']([^"']+)["']/i)
  if(!tag||!html.trimEnd().endsWith('</html>'))throw Error('Incomplete atlas')
  // A newer deployment can be served, but only its own worker may store its document.
  if(tag[1]!==VERSION){
   if(installing)throw Error('Version changed')
   return r
  }
  const cache=await caches.open(PAGE)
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
  if(url.href!==HOME&&url.href!==INDEX){
   if(url.pathname===ROOT.pathname&&/^\?v=[0-9a-z.-]+$/i.test(url.search)){
    const latest=fetch(req).then(r=>r.ok?r:null).catch(()=>null)
    event.respondWith((async()=>{
     const saved=await caches.match(HOME,{cacheName:PAGE})
     return (saved?await Promise.race([latest,delay(1600)]):await latest)||saved||Response.error()
    })())
    event.waitUntil(latest.then(()=>warm()))
   }
   return
  }
  const live=download(HOME,true,false).catch(()=>null)
  event.waitUntil(live.then(()=>warm()))
  event.respondWith((async()=>{
   const saved=await caches.match(HOME,{cacheName:PAGE})
   const fresh=await (saved?Promise.race([live,delay(300)]):live)
   return fresh||saved||fetch(req)
  })())
  return
 }
 if(!local(url)||req.cache==='reload'||req.cache==='no-store')return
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
