import {initStage} from './engine.js'
import spots from './spots.json'
import route from './route.json'
import {ids,labels,captions,pins,shortNames} from './places.js'
const $=id=>document.getElementById(id),body=document.body,canvas=$('stage'),world=$('world'),audio=$('audio'),rail=$('rail'),drawer=$('drawer')
const narrow=()=>canvas.clientWidth/canvas.clientHeight<.84
const touch=matchMedia('(pointer:coarse)').matches
const clamp=(x,low,high)=>Math.min(high,Math.max(low,x))
let lang=Number(new URLSearchParams(location.search).get("lang")!=="zh"),at=13,engine,following=false,paused=false,mode='loading',endTitle=false,firstTitle=false
let yaw=0,pitch=0,dist=1,home,zoom=1,frame=0,prev=0,shotAt=-1
let liteTime=0,videoOrigin=0,silent=false,toastHandle,group=-1,tab=0,timer=0,oldPoster=13
const tr=k=>labels[k][lang]
function label(id,k=id){
 const el=$(id);el.setAttribute('aria-label',tr(k));el.title=tr(k)
}
function icon(id,key){$(id).querySelector('use').setAttribute('href','#i-'+key)}
function toast(text){
 clearTimeout(toastHandle);$('toast').textContent=text;$('toast').hidden=false
 toastHandle=setTimeout(()=>$('toast').hidden=true,2700)
}
function textPair(i){
 const a=spots[i],cn=a.cn.replace(/ 号 +/,' 号 · '),en=a.kit?a.cn.split(' ')[0]+' · '+a.name:a.name
 return lang?[en,cn]:[cn,en]
}
function updateControls(){
 const k=following?(paused?'resume':'pause'):'watch'
 label('watch',k);label('toggle',k);label('mute',audio.muted?'sound':'mute')
 $('watch').querySelector('span').textContent=tr(k)
 icon('watch',following&&!paused?'pause':'play');icon('toggle',paused?'play':'pause')
 icon('mute',audio.muted?'mute':'sound');$('mute').hidden=silent
 const back=spots[at].kit
 label('switch',back?'room':'switch')
 $('switch').querySelector('span').textContent=tr(back?'back':'shirt')
 icon('switch',back?'grid':'shirt')
}
function updateLanguage(){
 document.documentElement.lang=lang?'en':'zh-CN'
 $('lang').textContent=lang?'中':'EN'
 for(const e of ['catalog','plus','minus','reset','prev','next','share','dismiss','stage','rail','lang','seek','exit'])label(e)
 label('full',document.fullscreenElement?'out':'full');label('dismissShare','dismiss')
 $('brand').textContent=tr('brand');$('loadText').textContent=tr('load')
 $('catalog').querySelector('span').textContent=tr('catalog')
 $('drawer-title').textContent=tr('title')
 $('viewsTab').textContent=tr('stadium')+'  ·  17';$('kitsTab').textContent=tr('kits')+'  ·  16'
 $('credit').textContent=tr('fact');$('about').textContent=tr('credit')
 $('sharetitle').textContent=tr('copymanual')
 group=-1;paintText()
}
function paintText(){
 const sp=spots[at],index=series(+sp.kit).indexOf(at)+1
 let [title,tag]=textPair(at),facts=captions[at]?.[lang]||''
 if(firstTitle){title=lang?'Anfield':'安菲尔德';tag=lang?'安菲尔德':'ANFIELD'}
 if(endTitle){title=lang?'You’ll Never Walk Alone':'你永远不会独行';tag=lang?'你永远不会独行':'You’ll Never Walk Alone';facts=''}
 if(at===0&&mode==='lite'&&!following)facts=lang?'Anfield under the floodlights.':'灯光下的安菲尔德全景。'
 $('name').textContent=title;$('tag').textContent=tag;$('fact').textContent=facts.replace(/阿诺德|香克利|达格利什|维尔茨|安菲尔德|索博斯洛伊/g,s=>[...s].join('\u2060'))
 $('count').textContent=tr(sp.kit?'shirt':'stadium')+'  '+String(index).padStart(2,'0')+' / '+(sp.kit?16:17)
 $('hint').textContent=tr(mode==='lite'?'lite':touch?'touch':'hint')
 $('still').alt=title+' · '+tag
 const [stand,x,y]=pins[at]||pins[5]
 document.querySelectorAll('#map .here').forEach(el=>el.classList.remove('here'))
 if(stand)$(stand).classList.add('here')
 $('pin').style.visibility=stand?'visible':'hidden'
 if(stand)$('pin').setAttribute('transform','translate('+x+' '+y+')')
 updateControls()
 if(!following)selectRail()
}
function setPoster(i){
 if(oldPoster===i&&$('poster').style.getPropertyValue('--poster'))return
 oldPoster=i
 const src='views/'+i+'.webp'
 $('still').src=src
 $('poster').style.setProperty('--poster','url('+src+')')
}
function preview(i,card){
 const button=document.createElement('button'),pic=document.createElement('span')
 const names=textPair(i)
 button.type='button';button.dataset.view=i;button.className=card?'card':'thumb'
 button.title=names.join(' · ');button.setAttribute('aria-label',button.title)
 button.setAttribute('aria-current',String(i===at));pic.className='preview'
 pic.style.setProperty('--x',((i%3)*50)+'%');pic.style.setProperty('--y',(Math.floor(i/3)*10)+'%')
 button.append(pic)
 if(card){
  const title=document.createElement('b'),small=document.createElement('small')
  title.textContent=names[0];small.textContent=names[1];button.append(title,small)
 }
 button.onclick=()=>{if(drawer.open)drawer.close();go(i,true)}
 return button
}
const sequence=[13,1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,0]
const players=Array.from({length:16},(_,i)=>i+17).sort((a,b)=>parseInt(spots[a].cn)-parseInt(spots[b].cn))
function series(k){return k?players:sequence}
function selectRail(){
 const k=+spots[at].kit,change=group!==k
 if(change){
  group=k;rail.replaceChildren(...series(k).map(i=>preview(i,false)))
 }
 for(const b of rail.children)b.setAttribute('aria-current',String(+b.dataset.view===at))
 const selected=rail.querySelector('[aria-current=true]')
 const left=selected.offsetLeft+(selected.offsetWidth-rail.clientWidth)*.5
 rail.scrollTo({left,behavior:change||matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})
}
function showTab(k){
 tab=k
 $('viewsTab').setAttribute('aria-pressed',String(!k));$('kitsTab').setAttribute('aria-pressed',String(!!k))
 $('cards').replaceChildren(...series(k).map(i=>preview(i,true)))
 const wrap=$('cards').parentElement,active=$('cards').querySelector('[aria-current=true]')
 wrap.scrollTop=active?Math.max(0,active.offsetTop-$('cards').offsetTop-wrap.clientHeight*.25):0
}
function adjacent(n){
 const seq=series(+spots[at].kit);go(seq[(seq.indexOf(at)+seq.length+n)%seq.length],true)
}
function hashAt(){
 const key=location.hash.slice(1).toLowerCase()
 if(key==='kits')return 24
 const i=ids.indexOf(key);return i>=0?i:13
}
function siteURL(i){return location.origin+location.pathname+(lang?'':'?lang=zh')+(i===13?'':'#'+ids[i])}
async function share(){
 const href=siteURL(at)
 try{
  await navigator.clipboard.writeText(href);toast(tr('copied'))
 }catch{
  $('linkText').value=href;$('linkDialog').showModal();$('linkText').focus();$('linkText').select()
 }
}
function fovFit(fov,idx,guide=false){
 const aspect=canvas.clientWidth/canvas.clientHeight
 if(aspect<.57&&(idx===9||(!guide&&at===4)))return Math.min(112,360/Math.PI*Math.atan(Math.tan(fov*Math.PI/360)*.57/aspect))
 if(aspect<.56&&[14,15].includes(idx))return Math.min(110,360/Math.PI*Math.atan(Math.tan(fov*Math.PI/360)*.56/aspect))
 if(guide&&idx===1&&aspect<.57&&timeNow()<14.3)return Math.min(108,fov+7*clamp((14.3-timeNow())/.8,0,1))
 if(guide&&aspect>1.1&&idx===11)return Math.max(70,fov)
 return fov
}
function setup(){
 const sp=spots[at],vec=sp.p.map((p,i)=>sp.q[i]-p)
 if(at===4&&narrow())vec[2]+=.21
 const len=Math.hypot(...vec)
 yaw=Math.atan2(vec[0],-vec[2]);pitch=Math.asin(vec[1]/len)
 home=at===0?sp.q:sp.p
 dist=len;zoom=1
}
function paint(){
 if(!engine)return
 const sp=spots[at],cs=Math.cos(pitch),dir=[Math.sin(yaw)*cs,Math.sin(pitch),-Math.cos(yaw)*cs]
 let p=home,q=home.map((a,i)=>a+dir[i])
 let fov=fovFit(narrow()?(sp.kit?sp.fov+7:sp.fov):sp.wide,sp.idx)
 if(at===0){
  p=home.map((a,i)=>a-dir[i]*dist*zoom*(narrow()?1.41:1.0));q=home
 }else fov=clamp(fov*zoom,16,111)
 engine.render({p,q,fov,idx:sp.idx})
}
function go(i,hash=false){
 stopWalk();at=i;firstTitle=false;endTitle=false;shotAt=-1
 if(hash)try{history.replaceState(null,'',siteURL(at))}catch{}
 if(mode!=='ready')setPoster(i)
 setup();paintText();paint()
}
function changeZoom(r){
 if(following||!engine)return
 zoom=clamp(zoom*r,at===0?.53:.29,at===0?1.86:1.74);paint()
}
function timeNow(){
 if(!silent)return audio.currentTime
 return paused?liteTime:(performance.now()-videoOrigin)/1000
}
function follow(t){
 if(!following)return
 if(t>=60){stopWalk();go(0,true);return}
 const ix=route.findIndex(s=>t>=s.fromTime&&t<s.toTime),shot=route[Math.max(0,ix)]
 const f=(t-shot.fromTime)*20,j=clamp(Math.floor(f),0,shot.frames.length-2)
 const z=shot.frames[j].map((a,i)=>a+(shot.frames[j+1][i]-a)*(f-j))
 const loc=shot.spot+(shot.idx===2&&t>=19.875?1:0)
 if(shotAt!==ix||loc!==at){
  shotAt=ix;at=loc;firstTitle=ix===0;endTitle=ix===14
  if(!engine)setPoster(loc)
  paintText()
 }
 $('clock').textContent='0:'+String(Math.floor(t)).padStart(2,'0')
 $('seek').value=t;$('seek').style.setProperty('--value',t/60*100+'%')
 if(engine){
  const fov=fovFit(narrow()?z[6]:Math.min(84,z[6]*.86),shot.idx,true)
  engine.render({p:z.slice(0,3),q:z.slice(3,6),roll:z[7],idx:shot.idx,fov,gain:z[8],t})
 }
}
function tick(stamp){
 if(!following||paused)return
 if(stamp-prev>29){prev=stamp;follow(timeNow())}
 if(following)frame=requestAnimationFrame(tick)
}
function stopWalk(){
 if(!following)return
 following=false;paused=false;firstTitle=false;endTitle=false;shotAt=-1;timer++
 audio.pause();cancelAnimationFrame(frame);body.classList.remove('guided')
}
function silentMode(t){
 if(!following||silent)return
 audio.pause();silent=true;liteTime=t;videoOrigin=performance.now()-t*1000
 updateControls();toast(tr('silent'))
}
function play(){
 if(following&&!paused){
  liteTime=timeNow();paused=true;timer++;audio.pause();cancelAnimationFrame(frame);updateControls();return
 }
 if(!following){
  following=true;shotAt=-1;silent=false;liteTime=0;audio.currentTime=0;body.classList.add('guided')
  follow(0)
 }
 paused=false;const id=++timer
 if(!silent){
  audio.play().catch(()=>{if(id===timer)silentMode(liteTime)})
  setTimeout(()=>{if(id===timer&&following&&!paused&&!silent&&audio.currentTime<=liteTime+.05)silentMode(liteTime)},4300)
 }else videoOrigin=performance.now()-1000*liteTime
 updateControls();cancelAnimationFrame(frame);frame=requestAnimationFrame(tick)
}
function seek(t){
 if(!following)return
 liteTime=clamp(t,0,59.999)
 if(!silent)audio.currentTime=liteTime
 else videoOrigin=performance.now()-liteTime*1000
 follow(liteTime)
}
function initUI(){
 $('watch').onclick=play;$('toggle').onclick=play
 audio.onended=()=>{if(following&&!silent)go(0,true)}
 audio.onpause=()=>{if(following&&!paused&&!silent&&!audio.ended&&audio.paused){paused=true;updateControls()}}
 $('seek').oninput=()=>seek(+$('seek').value)
 $('mute').onclick=()=>{audio.muted=!audio.muted;updateControls()}
 $('exit').onclick=()=>go(at,true)
 $('lang').onclick=()=>{lang=1-lang;updateLanguage()}
 $('share').onclick=share;$('dismissShare').onclick=()=>$('linkDialog').close()
 $('switch').onclick=()=>go(spots[at].kit?5:24,true)
 $('catalog').onclick=()=>{drawer.showModal();showTab(+spots[at].kit)}
 $('viewsTab').onclick=()=>showTab(0);$('kitsTab').onclick=()=>showTab(1)
 $('dismiss').onclick=()=>drawer.close()
 for(const dialog of [drawer,$('linkDialog')])dialog.onclick=e=>{
  if(e.target!==dialog)return
  const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
 }
 $('prev').onclick=()=>adjacent(-1);$('next').onclick=()=>adjacent(1)
 $('reset').onclick=()=>go(at);$('plus').onclick=()=>changeZoom(.8);$('minus').onclick=()=>changeZoom(1.25)
 $('full').hidden=!document.fullscreenEnabled
 $('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').hidden=true}}
 document.addEventListener('fullscreenchange',()=>{icon('full',document.fullscreenElement?'collapse':'fs');label('full',document.fullscreenElement?'out':'full')})
 window.addEventListener('hashchange',()=>go(hashAt()))
 rail.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();rail.scrollLeft+=e.deltaY}},{passive:false})
 window.addEventListener('keydown',e=>{
  if(drawer.open||$('linkDialog').open||e.altKey||e.metaKey||e.ctrlKey||e.target.tagName==='INPUT')return
  switch(e.key){
   case 'Escape':if(following)go(at,true);break
   case 'ArrowRight':following?seek(timeNow()+4):adjacent(1);break
   case 'ArrowLeft':following?seek(timeNow()-4):adjacent(-1);break
   case 'Home':go(13,true);break
   case '+':case '=':changeZoom(.85);break
   case '-':changeZoom(1/.85);break
   case ' ':if(e.target.tagName!=='BUTTON'){e.preventDefault();play()}break
  }
 })
 window.addEventListener('resize',()=>{
  engine?.resize()
  if(following)follow(timeNow())
  else {paint();selectRail()}
 })
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&following&&!paused)play()})
}
function pointers(){
 const fingers=new Map()
 function span(){const [a,b]=fingers.values();return Math.hypot(a[0]-b[0],a[1]-b[1])}
 let x0,y0,gesture=false,lastTap=0
 world.onpointerdown=e=>{
  if(e.button!==0)return
  if(!fingers.size){x0=e.clientX;y0=e.clientY;gesture=false}
  world.setPointerCapture(e.pointerId)
  fingers.set(e.pointerId,[e.clientX,e.clientY])
 }
 world.onpointermove=e=>{
  const last=fingers.get(e.pointerId);if(!last)return
  const pair=fingers.size===2,len=pair?span():0
  if(!gesture&&!pair&&Math.hypot(e.clientX-x0,e.clientY-y0)<4)return
  gesture=true
  if(following)go(at,true)
  fingers.set(e.pointerId,[e.clientX,e.clientY])
  if(!engine)return
  if(pair){changeZoom(len/Math.max(2,span()));return}
  const r=(touch?.005:.0038)*Math.min(1,zoom)
  yaw-=(e.clientX-last[0])*r;pitch=clamp(pitch+(e.clientY-last[1])*r,-1.549,at===0?-.17:1.549);paint()
 }
 world.onpointerup=e=>{
  if(!fingers.has(e.pointerId))return
  fingers.delete(e.pointerId)
  if(fingers.size)return
  if(!gesture){
   if(following)play()
   else if(performance.now()-lastTap<310)go(at)
   lastTap=performance.now()
  }else if(!engine&&Math.abs(e.clientX-x0)>45)adjacent(e.clientX<x0?1:-1)
 }
 world.onpointercancel=world.onlostpointercapture=e=>fingers.delete(e.pointerId)
 world.addEventListener('wheel',e=>{e.preventDefault();changeZoom(Math.exp(.001*e.deltaY))},{passive:false})
}
function fallback(){
 mode='lite';engine=undefined;body.classList.remove('ready');body.classList.add('lite')
 setPoster(at);paintText()
}
async function boot(){
 at=hashAt();setup();setPoster(at);initUI();updateLanguage();pointers()
 try{
  if(new URLSearchParams(location.search).get('lite')==='1'){fallback();return}
  const stage=await initStage(canvas,p=>{
   $('percent').textContent=p+'%';$('loading').style.setProperty('--progress',p+'%')
  },fallback)
  if(mode==='lite')return
  engine=stage
  if(following)follow(timeNow());else paint()
  mode='ready';body.classList.add('ready')
 }catch(e){console.warn('Using rendered views',e);fallback()}
}
boot()
