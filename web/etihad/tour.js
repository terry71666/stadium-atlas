const $=key=>document.getElementById(key),V=$('viewport'),audio=$('music'),canvas=$('stage')
const drawings={
 share:'<path d="M12 15V2.75m-5 5L12 2.5l5 5.25M6 11H4a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 4 21h16a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 20 11h-2"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>',
 done:'<path d="m4 12 5.5 5.5L20 6"/>',
 closeup:'<circle cx="10.5" cy="10.5" r="6.9"/><path d="M16 16l5 5m-13-10.5h5m-2.5-2.5v5"/>',

 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3q-8 9 0 18 8-9 0-18Z"/>',
 cube:'<path d="M12 2 3 7v10l9 5 9-5V7L12 2Zm0 10L3 7m9 5v10m0-10 9-5"/>',
 photo:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="15.4" cy="8.5" r="1.3"/><path d="m3 17 6-6 9 9m-4-4 3-3 4 4"/>',
 sun:'<circle cx="12" cy="12" r="4.4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 moon:'<path d="M20.9 14.7A9.3 9.3 0 0 1 9.3 3.1a9.1 9.1 0 1 0 11.6 11.6Z"/>',
 dusk:'<path d="M3 15h18M6 19h12M12 3v2M4 7l1.7 1.5M20 7l-1.7 1.5M6 15a6 6 0 1 1 12 0"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
 reset:'<path d="M4 10a8 8 0 1 1 2 8M4 4v6h6"/><circle cx="12" cy="12" r="2.1"/>',
 start:'<path d="M3 9V4a1 1 0 0 1 1-1h5m6 0h5a1 1 0 0 1 1 1v5m0 6v5a1 1 0 0 1-1 1h-5m-6 0H4a1 1 0 0 1-1-1v-5"/>',
 end:'<path d="M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3"/>',
 play:'<path fill="currentColor" stroke="none" d="M6 3.8q0-1.8 1.8-.8l13.3 8.1q1.2.9 0 1.8L7.8 21q-1.8 1-1.8-.8Z"/>',
 pause:'<path stroke-width="4.2" d="M8 5v14m8-14v14"/>',
 back:'<path fill="currentColor" stroke="none" d="M18 5v14a1 1 0 0 1-1.5 1L6 13v-2l10.5-7A1 1 0 0 1 18 5Z"/><path d="M5.6 5v14" stroke-width="2.6"/>',
 next:'<path fill="currentColor" stroke="none" d="M6 5v14a1 1 0 0 0 1.5 1L18 13v-2L7.5 4A1 1 0 0 0 6 5Z"/><path d="M18.4 5v14" stroke-width="2.6"/>',
 volume:'<path d="m3 9 4-.1L12.2 4v16L7 15H3Zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
 mute:'<path d="m3 9 4-.1L12.2 4v16L7 15H3Zm13 .5 5 5m0-5-5 5"/>',
 map:'<path d="M2.5 5.7 9 3l6 2.7L21.5 3v15L15 21l-6-2.8L2.5 21ZM9 3v15.2M15 5.7V21"/>',
 shirt:'<path d="m8 3-6 3 2.2 5L7 10v11h10V10l2.8 1L22 6l-6-3a4 4 0 0 1-8 0Z"/>',
 x:'<path d="m6 6 12 12M18 6 6 18"/>',
 drag:'<path d="M3 8v8M21 8v8M5 12h14M9 8l-4 4 4 4m6-8 4 4-4 4"/>'
}
const icon=key=>'<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+drawings[key]+'</svg>'
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v)),mix=(a,b,t)=>a+(b-a)*t,lerp=(a,b,t)=>a.map((x,j)=>mix(x,b[j],t))
const pad=n=>String(n).padStart(2,'0'),stamp=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t)%60)
const cue=DATA.cuts,kitCount=DATA.kits.length,total=DATA.stops.length,extraStart=total+kitCount,extraCount=DATA.extras.length
let en=false,active=0,clockAt=0,fixed=true,playing=false,silentClock=false,audioBase=0
let model=null,problem=false,flat=false,ready=false,dark=-1,inFocus=false
let yaw=0,tilt=0,zoom=1,panX=0,panY=0
let uiTimer,helpTimer,frameId=0,redrawId=0,panel='',tab=0,lastBtn,gesturing=false
const tr=(zh,eng)=>en?eng:zh,live=()=>model&&!flat&&!needsPlate(),kit=()=>active>=total&&active<extraStart,detail=()=>active>=extraStart
function setButton(key,draw,target,visible=''){
 const b=$(key);b.innerHTML=(draw?icon(draw):'')+(visible?'<span>'+visible+'</span>':'')
 b.title=target;b.setAttribute('aria-label',target)
}
function showToast(t){
 clearTimeout(uiTimer);$('notice').textContent=t;$('notice').classList.add('show')
 uiTimer=setTimeout(()=>$('notice').classList.remove('show'),2060)
}
function hint(visible){
 clearTimeout(helpTimer);$('help').classList.toggle('gone',!visible)
 if(visible)helpTimer=setTimeout(()=>hint(false),4600)
}
function controlText(){
 setButton('play',playing?'pause':'play',playing?tr('暂停导览','Pause tour'):tr('播放 90 秒导览','Play 90-second tour'))
 $('play').setAttribute('aria-pressed',String(playing))
 setButton('sound',audio.muted?'mute':'volume',audio.muted?tr('开启音乐','Unmute'):tr('静音','Mute'))
 setButton('prev','back',kit()?tr('上一件球衣','Previous shirt'):tr('上一站','Previous stop'))
 setButton('next','next',kit()?tr('下一件球衣','Next shirt'):tr('下一站','Next stop'))
 $('hint').textContent=playing?tr('正在导览','On tour'):kit()?tr('切换球衣','Browse shirts'):detail()?tr('特写视角','Extra views'):tr('90 秒导览','90-second tour')
 $('seek').setAttribute('aria-label',tr('导览进度','Tour progress'))
}
function visualText(){
 const title=live()?tr('切换到高清图集','Switch to the gallery'):tr('切换到 3D 模型','Switch to the 3D model')
 setButton('mode',live()||!ready&&!problem?'cube':'photo',!ready&&!problem?tr('加载 3D 模型','Loading model'):problem?tr('高清图集模式','Gallery mode'):title,!ready&&!problem?'···':live()?'3D':tr('图集','Gallery'))
 $('mode').disabled=!isLite&&!problem&&!ready
 if(isLite)setButton('mode','cube',tr('加载 3D 模型','Load 3D model'),'3D')
 if(problem)setButton('mode','photo',tr('重试加载 3D 模型','Retry 3D'),tr('重试','Retry'))
 else if(model&&needsPlate()&&!flat)setButton('mode','photo',tr('高清图集','Gallery'),tr('图集','Gallery'))
 syncDetail()
 $('light').hidden=!live()||!['all','stadium','plaza'].includes(DATA.views[active].z)
 setButton('light',['sun','dusk','moon'][dark]||'sun',tr('切换光线','Change lighting'))
 $('light').classList.toggle('choice',dark!==-1)
 $('help').innerHTML=icon('drag')+ (live()?(matchMedia('(pointer:coarse)').matches?tr('拖动环顾 · 双指缩放','Drag to look around · Pinch to zoom'):tr('拖动环顾 · 滚轮缩放','Drag to look around · Scroll to zoom')):tr('左右滑动切换视角','Swipe to change scenes'))
}
function general(){
 document.documentElement.lang=en?'en':'zh-CN'
 setButton('share','share',tr('分享当前视角','Share this view'))
 setButton('map','map',tr('打开导览地图','Open tour map'),tr('地图','Map'))
 setButton('shirts','shirt',tr('浏览 18 件球衣','Explore 18 shirts'),tr('球衣','Kits'))
 setButton('lang',null,en?'切换成中文':'Switch to English',en?'中':'EN')
 setButton('focus','start',tr('隐藏界面','Hide controls'));setButton('focusout','end',tr('显示界面','Show controls'))
 setButton('zoomIn','plus',tr('放大','Zoom in'));setButton('zoomOut','minus',tr('缩小','Zoom out'))
 setButton('reset','reset',tr('还原视角','Reset camera'))
 setButton('close','x',tr('关闭','Close'))
 controlText();visualText()
}
function labels(animate=true){
 let zh,eng,sentence
 if(detail()){
  const s=DATA.extras[active-extraStart];zh=s.cn;eng=s.en;sentence=en?s.detail:s.zh
  $('count').textContent=tr('特写 ','EXTRA ')+pad(active-extraStart+1)+' / '+extraCount
 }else if(kit()){
  const [n,print,cn,name]=DATA.kits[active-total]
  zh=cn;eng=name
  $('count').textContent=tr(n+' 号','NO. '+n)
  sentence=tr('2026/27 赛季主场球衣 · '+print,'2026/27 home shirt · '+print)
 }else{
  const s=DATA.stops[active];zh=s.cn;eng=s.en;sentence=en?s.detail:s.zh
  $('count').textContent=pad(active+1)+' / '+total
 }
 $('heading').textContent=en?eng:zh;$('heading').classList.toggle('en',en)
 $('second').textContent=en?zh:eng;$('explain').textContent=sentence
 if(animate){$('copy').classList.remove('change');void $('copy').offsetWidth;$('copy').classList.add('change')}
 if(!live())updatePhoto()
 updateLocation();if(!isLite)supplySculpture();syncCanvas();visualText();controlText()
}
function updatePhoto(){
 setStill()
}
function rail(){
 $('elapsed').style.width=(clockAt/90*100).toFixed(4)+'%'
 $('seek').value=clockAt;$('now').textContent=stamp(clockAt)
 $('seek').setAttribute('aria-valuetext',stamp(clockAt))
}
function locate(t){let i=0;while(i<total-1&&t>=cue[i+1])i++;return i}
function motion(i,t){
 const s=DATA.stops[i],u=clamp((t-cue[i])/(cue[i+1]-cue[i]),0,1)
 const sculpture=DATA.monuments[i];
 if(sculpture){
  if(i===6)return sculpture[u<.375?1:0];
  return sculpture[u<(i===4?.50:.666667)?0:1];
 }
 const w=(i===14||i===15)?u:u*.588+.412*(3*u*u-2*u*u*u)
 return {o:add(lerp(s.a,s.b,w),mul(s.bend,4*w*(1-w))),p:lerp(s.p,s.q,w),f:mix(...s.f,w),n:mix(...s.n,w),z:s.z,g:s.g,r:s.r*(1-1.67*w)}
}
function mainCam(){
 const c={...(fixed||kit()||detail()?DATA.views[active]:motion(active,clockAt))}
 if(yaw||tilt){
  const orbit=[0,2,3,4,6,18,19,25].includes(active)
  const v=orbit?sub(c.o,c.p):sub(c.p,c.o),d=Math.sqrt(dot(v,v))
  let az=Math.atan2(v[1],v[0])+yaw,el=Math.asin(v[2]/d)+tilt
  if(c.z==='all')el=clamp(el,.19,1.557)
  else if(orbit){
   const min=([2,3,4,6].includes(active)?5.88:.046)
   el=clamp(el,Math.asin(clamp((min-c.p[2])/d,-.92,.81)),1.34)
  }else el=clamp(el,-1.452,1.452)
  const v2=mul([Math.cos(az)*Math.cos(el),Math.sin(az)*Math.cos(el),Math.sin(el)],d)
  if(orbit)c.o=add(c.p,v2);else c.p=add(c.o,v2)
  c.r=0
 }
 if(dark>=0){c.n=[.11,.55,1][dark];c.g=[.95,1.,1.18][dark]}
 c.f=clamp(Math.atan(Math.tan(c.f*Math.PI/360)/zoom)*360/Math.PI,15,113)
 return c
}
function clearOffsets(){yaw=0;tilt=0;zoom=1;dark=-1;panX=0;panY=0}
function paint(fast=false){
 if(live()){
  model.render(mainCam(),clockAt,fast);return
 }
 const z=Math.max(1,zoom)
 let sz=z,dx=panX,dy=panY
 if(playing&&!DATA.monuments[active]&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  const t=clamp((clockAt-cue[active])/(cue[active+1]-cue[active]),0,1)
  sz=1.024+.06*(active%2?t:1-t);dy=innerHeight*(t-.5)*.019
 }
 $('preview').style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+sz+')'
}
function requestPaint(){if(!redrawId)redrawId=requestAnimationFrame(()=>{redrawId=0;paint(playing||gesturing)})}
function seek(t){
 clockAt=clamp(t,0,90);const i=locate(clockAt);fixed=false
 if(i!==active){active=i;clearOffsets();labels()}
 rail()
}
function pause(){
 if(!playing)return
 playing=false;runId++;syncDetail();trackWaiting=false;remember();cancelAnimationFrame(frameId);audio.pause();controlText();requestPaint()
}
function jump(i){
 pause();hint(false);clearOffsets();active=i;fixed=true
 clockAt=kit()?cue[10]:detail()?cue[DATA.extras[active-extraStart].link]:cue[active]
 labels();rail();requestPaint()
}
function step(dir){
 if(detail())jump(extraStart+(active-extraStart+dir+extraCount)%extraCount)
 else if(kit())jump(total+(active-total+dir+kitCount)%kitCount)
 else jump((active+total+dir)%total)
}
function ended(){pause();fixed=false;seek(90);clearOffsets();requestPaint()}
let lastRender=0,runId=0,audWatch=0,audWarned=false,lastSound=0
function tick(ms){
 if(!playing)return
 let t=Math.max(0,(ms-audioBase)/1000)
 if(!silentClock){
  if(Math.abs(audio.currentTime-lastSound)>.002){lastSound=audio.currentTime;audWatch=ms}
  if(ms-audWatch>790||audio.readyState<2){silentClock=true;audioBase=ms-clockAt*1000;t=clockAt}
  else {t=audio.currentTime;audioBase=ms-t*1000}
 }
 if(silentClock){
  if(audio.readyState>=2&&!audio.paused&&!audio.ended&&audio.currentTime>lastSound+.009){
   if(Math.abs(t-audio.currentTime)>.24)audio.currentTime=Math.min(t,89.998)
   else t=audio.currentTime
   lastSound=t;audWatch=ms;silentClock=false
  }
  if(ms-audWatch>2600&&!trackWaiting&&!audWarned&&!audio.muted){showToast(tr('当前浏览器无法播放配乐，导览继续','Music unavailable here. Continuing the tour.'));audWarned=true}
 }
 if(t>=89.998||(!silentClock&&audio.ended)){ended();return}
 if(ms-lastRender>=30||ms<lastRender){
  seek(t);paint(true);lastRender=ms
 }
 frameId=requestAnimationFrame(tick)
}
function play(){
 if(playing){pause();return}
 preloadRoute();
 hint(false);clearOffsets()
 if(detail()){active=DATA.extras[active-extraStart].link;clockAt=cue[active];labels()}
 if(kit()){active=10;clockAt=cue[10];labels()}
 if(clockAt>89.83)clockAt=0
 seek(clockAt);silentClock=true;playing=true;controlText();visualText();const id=++runId;lastSound=clockAt;audWatch=performance.now();audWarned=false
 audioBase=performance.now()-clockAt*1000
 const fail=()=>{if(!playing||id!==runId)return;silentClock=true;audioBase=performance.now()-clockAt*1000}
 playFrom(id).catch(fail)
 frameId=requestAnimationFrame(tick)
}
audio.onended=()=>{if(playing&&!silentClock)ended()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})


function card(i){
 const b=document.createElement('button'),shirt=i>=total&&i<extraStart,more=i>=extraStart
 const [n,print,zh,name]=more?['+'+pad(i-extraStart+1),'',DATA.extras[i-extraStart].cn,DATA.extras[i-extraStart].en]:shirt?DATA.kits[i-total]:[pad(i+1),'',DATA.stops[i].cn,DATA.stops[i].en]
 b.className='card';b.dataset.index=i;b.setAttribute('aria-current',String(i===active))
 b.innerHTML='<span class="mini"><span class="number">'+n+'</span><img alt="" loading="lazy"></span><span class="names"><b></b><small></small></span>'
 thumb(b,i);b.querySelector('b').textContent=en?name:zh
 b.querySelector('small').textContent=en?zh:name
 b.onclick=()=>{shut();jump(i)}
 $('list').append(b)
}
function pin(i,x,y,zh,name){
 let button=document.createElement('button');button.className='pin'+(active===i?' here':'')
 button.textContent=tr(zh,name);button.style.left=x+'%';button.style.top=y+'%';button.dataset.index=i
 button.onclick=()=>{shut();jump(i)}
 $('plan').append(button)
}
function drawerContent(){
 loadThumbs();
 const shirts=panel==='shirts'
 $('drawerK').textContent=shirts?'2026/27  ·  '+(en?'18 LOCKERS':'HOME KIT'):'ETIHAD STADIUM  ·  26 + 10'
 $('drawerH').textContent=shirts?tr('主队更衣室','Home dressing room'):tr('导览地图','Tour map')
 $('list').classList.toggle('shirts',shirts);$('list').replaceChildren()
 $('tabs').hidden=shirts;$('tabs').replaceChildren();$('plan').hidden=shirts||tab!==0;$('plan').replaceChildren()
 $('mapnote').hidden=!shirts&&tab!==0&&tab!==4
 if(shirts){
  $('mapnote').textContent=tr('点一件球衣进入更衣室，用左右箭头查看相邻的更衣位。','Choose a shirt. Use the arrows to visit the neighbouring lockers.')
  for(let i=0;i<kitCount;i++)card(i+total)
  $('detailnote').textContent=tr('选取 18 位男足一队球员。更衣位次序为导览编排。','A selection of 18 first-team players. Locker order is illustrative.')
 }else{
  const names=en?['Tour','Outside','Inside','Stands','Extras']:['主线','场外','室内','看台','特写']
  names.forEach((s,i)=>{
   const e=document.createElement('button');e.textContent=s;e.setAttribute('role','tab');e.dataset.tab=i;e.setAttribute('aria-selected',String(tab===i));e.onclick=()=>{tab=i;drawerContent();$('tabs').children[i].focus({preventScroll:true})};$('tabs').append(e)
  })
  const pins=[[7,50,7,'博物馆','Museum'],[22,50,24,'北看台','North'],[3,84,28,'席尔瓦','Silva'],[2,86,49,'孔帕尼','Kompany'],[4,84,69,'阿圭罗','Agüero'],[19,50,51,'中圈','Centre spot'],[6,14,49,'群雕','Bronzes'],[14,28,68,'通道','Tunnel'],[10,25,28,'更衣室','Lockers'],[20,50,86,'南看台','South']]
  $('plan').style.setProperty('--map','url("'+DATA.map+'")')
  pins.forEach(a=>pin(...a))
  $('mapnote').textContent=tab===4?tr('这 10 处特写可以自由查看。按播放键回到对应的导览段落。','These ten extra views sit outside the film. Press play to return to the related stop.'):tr('点地图标记直达，或在下方选择主线的 26 站。','Tap a pin or choose one of the 26 stops below.')
  const [a,b]=[[0,total],[0,7],[7,16],[16,total],[extraStart,extraStart+extraCount]][tab]
  for(let i=a;i<b;i++)card(i)
  $('detailnote').textContent=tr('非官方 3D 导览。室内、雕塑和周边均为艺术化建模，地图仅用于选择视角。','An independent 3D interpretation. The rooms, sculptures and surroundings are illustrative. This map is for switching views.')
 }
 $('inside').scrollTop=0
}
function openDrawer(name){
 pause();hint(false);panel=name;tab=detail()&&name==='map'?4:0;lastBtn=$(name);drawerContent()
 $('drawer').inert=false;$('drawer').setAttribute('aria-hidden','false')
 $('drawer').classList.add('open');$('backdrop').classList.add('open')
 $('hud').inert=true;$('close').focus({preventScroll:true})
}
function shut(){
 if(!panel)return
 panel='';$('hud').inert=false;$('drawer').classList.remove('open');$('backdrop').classList.remove('open')
 if(lastBtn)lastBtn.focus({preventScroll:true})
 $('drawer').inert=true;$('drawer').setAttribute('aria-hidden','true')
}
function focusMode(f){
 inFocus=f;document.body.classList.toggle('clean',f);$('focusout').hidden=!f
 $('hud').inert=f;hint(false)
 if(!f)$('focus').focus({preventScroll:true})
}
function reset(){
 pause();clearOffsets();visualText();requestPaint()
}
function changeScale(m){
 pause();hint(false);zoom=clamp(zoom*m,live()?.681:1,live()?4.65:3.6);limitPan();requestPaint()
}
function limitPan(){
 const mx=innerWidth*(zoom-1)*.5,my=innerHeight*(zoom-1)*.5
 if(!live()){panX=clamp(panX,-mx,mx);panY=clamp(panY,-my,my)}
}
function changeLight(){
 if($('light').hidden)return
 pause();hint(false)
 if(dark<0){const original=mainCam().n;dark=original>.74?0:original<.35?1:2}
 else dark=(dark+1)%3
 visualText();requestPaint()
 showToast((en?['Daylight','Dusk','Floodlights']:['白天','黄昏','夜场'])[dark])
}
function toggleMode(){
 if(isLite){enableLive();return}
 if(problem){location.reload();return}
 if(!ready)return
 if(needsPlate()&&!flat){supplySculpture(true);return}
 pause();hint(false);updatePhoto();clearOffsets();flat=!flat;document.body.classList.toggle('live',!flat)
 visualText();requestPaint()
 showToast(live()?tr('实时 3D · 拖动环顾','3D · Drag to explore'):tr('高清图集 · 左右滑动','Gallery · Swipe to browse'))
}
const actions={share:openShare,play,prev:()=>step(-1),next:()=>step(1),map:()=>openDrawer('map'),shirts:()=>openDrawer('shirts'),close:shut,backdrop:shut,mode:toggleMode,
 lang:()=>{en=!en;general();labels(false);if(panel)drawerContent()},
 sound:switchSound,
 light:changeLight,zoomIn:()=>changeScale(1.23),zoomOut:()=>changeScale(1/1.23),reset,
 focus:()=>focusMode(true),focusout:()=>focusMode(false)}
for(let [id,fn] of Object.entries(actions))$(id).onclick=fn
for(const t of cue.slice(1,-1)){let p=document.createElement('i');p.style.left=t/90*100+'%';$('ticks').append(p)}
let resumeAfterSeek=false
$('seek').onpointerdown=()=>{resumeAfterSeek=playing;pause();hint(false)}
$('seek').oninput=e=>{if(playing)pause();clearOffsets();seek(Number(e.target.value));visualText();requestPaint()}
$('seek').onchange=()=>{if(resumeAfterSeek){resumeAfterSeek=false;play()}}
$('seek').onpointercancel=()=>{resumeAfterSeek=false}
document.addEventListener('keydown',e=>{
 if($('shareBox').open)return
 if(panel){
  if(e.key==='Escape')shut()
  if(e.key==='Tab'){
   const f=Array.from($('drawer').querySelectorAll('button:not(:disabled)')).filter(x=>x.offsetWidth>0)
   if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}
   if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}
  }
  return
 }
 if(e.key==='Escape'&&inFocus){focusMode(false);return}
 if(e.target===$('seek')||e.altKey||e.ctrlKey||e.metaKey)return
 let action={ArrowLeft:actions.prev,ArrowRight:actions.next,'+':actions.zoomIn,'=':actions.zoomIn,'-':actions.zoomOut,'0':reset,m:actions.sound,' ':play,Home:()=>jump(0)}[e.key]
 if(e.key===' '&&e.target.tagName==='BUTTON')return
 if(action){e.preventDefault();action()}
})


// Shared links contain a named station and optional camera parameters, never visitor identifiers.
let isLite=false,startInGallery=new URLSearchParams(location.search).get('lite')==='1'
const installed=new Set(),waiting=new Set(),broken=new Set()
const workFor=i=>i===6?'bronzes':[2,3,4].includes(i)?'steel':''
function needsPlate(){
 const k=workFor(active)
 return !!k&&!installed.has(k)
}
function syncCanvas(){
 document.body.classList.toggle('live',!!live())
 if(!live())setStill()
}
function setStill(){
 const p=DATA.photos[active],img=$('poster')
 if(img.getAttribute('src')!==p){img.src=p;$('screen').src=p}
 img.alt=$('heading').textContent+' · '+$('second').textContent
}
function syncDetail(){
 const b=$('detailCam'),m=DATA.monuments[active]
 b.hidden=!(m&&live()&&!playing)
 if(b.hidden)return
 const near=isNear()
 setButton('detailCam',near?'start':'closeup',near?tr('切回雕像全景','View full sculpture'):tr('看雕像材质特写','See sculpture detail'),near?tr('全景','Full view'):tr('特写','Detail'))
}
function isNear(){
 if(fixed||!DATA.monuments[active])return false
 return motion(active,clockAt)===DATA.monuments[active][1]
}
$('detailCam').onclick=()=>{
 if(!DATA.monuments[active])return
 if(isNear()){jump(active);return}
 pause();hint(false);clearOffsets()
 fixed=false;clockAt=cue[active]+(cue[active+1]-cue[active])*(active===6?.18:.81)
 rail();syncDetail();remember();requestPaint()
}
async function getWork(k,urgent=false){
 if(!k||isLite||problem||installed.has(k)||waiting.has(k)||(!urgent&&broken.has(k)))return
 waiting.add(k);broken.delete(k)
 try{
  await fetchMeshPack(k,()=>{},urgent?'high':'low')
  if(!model)return
  model.installSculpture(k)
  installed.add(k)
  syncCanvas();visualText();requestPaint()
 }catch(e){
  broken.add(k)
  if(workFor(active)===k){
   syncCanvas();visualText()
   showToast(tr('正在显示高清图，点图集重试 3D','Gallery view. Tap Gallery to retry 3D.'))
  }
 }finally{waiting.delete(k)}
}
function supplySculpture(retry=false){
 const k=workFor(active)
 if(k&&(!broken.has(k)||retry))getWork(k,true)
 if(model&&!flat&&!isLite&&!problem&&active===1&&!navigator.connection?.saveData)getWork('steel')
}
function prefetchSculptures(){
 if(playing&&!flat&&!problem){
  if(active<=4)getWork('steel')
  if(active<=6)getWork('bronzes')
 }
}
function preloadRoute(){
 if(!flat&&!isLite&&!problem){
  if(active<5||clockAt>=89.83)getWork('steel',true)
  if(active<7||clockAt>=89.83)getWork('bronzes')
 }
 if(!live()){
  for(let n=1;n<=3;n++){
   const pic=new Image()
   pic.fetchPriority='low';pic.src=DATA.photos[(locate(clockAt)+n)%total]
  }
 }
}
function useLite(){
 isLite=true;flat=true;$('busy').hidden=true
 syncCanvas();visualText();hint(true);requestPaint()
}
function enableLive(){
 const u=new URL(location.href)
 u.search='?3d=1';u.hash=locationHash(false)
 location.replace(u.toString())
}
let beganThumbs=false
function thumb(b,i){
 const pic=b.querySelector('img')
 if(window.cityThumbnails)pic.src=window.cityThumbnails[i]
 else if(beganThumbs==='error')pic.src=DATA.photos[i]
}
function fillCards(){
 for(const el of $('list').querySelectorAll('.card'))thumb(el,Number(el.dataset.index))
}
window.addEventListener('citythumbs',fillCards)
function loadThumbs(){
 if(beganThumbs)return
 beganThumbs=true
 const t=document.createElement('script');t.src='thumbs.js'
 t.onerror=()=>{beganThumbs='error';fillCards()}
 document.head.append(t)
}
function updateLocation(){
 document.title=$('heading').textContent+' · '+(en?'Etihad Stadium 3D':'曼城主场 3D 导览')
 if(!playing)remember()
 if(playing&&!live()){
  const pic=new Image();pic.fetchPriority='low';pic.src=DATA.photos[(active+1)%total]
 }
}
function locationHash(includeFlat=true){
 const opts=new URLSearchParams()
 opts.set('lang',en?'en':'zh')
 if(!fixed&&active<total&&clockAt!==cue[active])opts.set('t',String(Math.floor(clockAt*1000)/1000))
 if((includeFlat&&flat&&!problem)||isLite&&includeFlat)opts.set('view','gallery')
 if(Math.abs(yaw)>.001)opts.set('r',String(+(Math.atan2(Math.sin(yaw),Math.cos(yaw))).toFixed(4)))
 if(Math.abs(tilt)>.001)opts.set('v',String(+tilt.toFixed(4)))
 if(Math.abs(zoom-1)>.001)opts.set('z',String(+zoom.toFixed(3)))
 if(dark>=0)opts.set('light',dark)
 if(flat&&zoom>1){
  if(panX)opts.set('x',String(+(panX/innerWidth).toFixed(4)))
  if(panY)opts.set('y',String(+(panY/innerHeight).toFixed(4)))
 }
 const s=opts.toString()
 return DATA.names[active]+(s?'?'+s:'')
}
function remember(){
 if(playing||!history.replaceState)return
 const h=locationHash()
 const suffix=h==='stadium'?'':'#'+h
 if(location.hash===suffix)return
 try{history.replaceState(null,'',location.pathname+location.search+suffix)}catch(e){}
}
function startFromLink(){
 const [slug,q]=location.hash.slice(1).split('?',2)
 const alias={room:'dressing-room',pitch:'centre',north:'pep-stand',etihad:'stadium',kits:'home-kit',cornerflag:'corner'}
 const id=DATA.names.indexOf(Object.prototype.hasOwnProperty.call(alias,slug)?alias[slug]:slug)
 const options=new URLSearchParams(q||'')
 const value=(k,min,max,other)=>{
  if(!options.has(k))return other
  const n=Number(options.get(k))
  return Number.isFinite(n)?clamp(n,min,max):other
 }
 active=id<0?0:id;en=(options.get('lang')||new URLSearchParams(location.search).get('lang'))!=='zh'
 clockAt=kit()?cue[10]:detail()?cue[DATA.extras[active-extraStart].link]:cue[active]
 fixed=true
 if(active<total&&options.has('t')){
  clockAt=value('t',cue[active],Math.min(90,cue[active+1]-(active===total-1?0:.0001)),clockAt);fixed=false
 }
 flat=options.get('view')==='gallery'
 if(flat&&!model)startInGallery=true
 yaw=value('r',-Math.PI,Math.PI,0);tilt=value('v',-1.65,1.65,0)
 zoom=value('z',flat?1:.681,flat?3.6:4.65,1)
 dark=['all','plaza','stadium'].includes(DATA.views[active].z)?Math.round(value('light',-1,2,-1)):-1
 panX=value('x',-1.3,1.3,0)*innerWidth;panY=value('y',-1.3,1.3,0)*innerHeight
 if(flat)limitPan()
}
window.addEventListener('hashchange',()=>{
 if($('shareBox').open)$('shareBox').close()
 pause();shut();hint(false);clearOffsets()
 startFromLink()
 if(isLite||problem)flat=true
 general();labels();rail();syncCanvas();requestPaint()
})
let qrLoading
function loadQR(){
 if(typeof CityQR!=='undefined')return Promise.resolve()
 if(!qrLoading)qrLoading=new Promise((resolve,reject)=>{
  const el=document.createElement('script')
  el.onload=resolve;el.onerror=reject;el.src='qr.js';document.head.append(el)
 })
 return qrLoading
}
async function drawQR(url){
 const el=$('code')
 $('qrWrap').hidden=false;el.hidden=true
 try{
  await loadQR()
  const data=CityQR.create(url,{errorCorrectionLevel:'Q'}).modules
  const n=data.size,q=8,edge=(n+8)*q
  const ctx=el.getContext('2d');el.width=el.height=edge
  ctx.fillStyle='#ffffff';ctx.fillRect(0,0,edge,edge)
  ctx.fillStyle='#061d31'
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(data.get(i,j))ctx.fillRect((4+j)*q,(4+i)*q,q,q)
  el.hidden=false
 }catch(e){$('qrWrap').hidden=true;qrLoading=null}
}
function openShare(){
 pause();hint(false);remember()
 const slug=locationHash()
 const url=location.origin+location.pathname+(slug==='stadium'?'':'#'+slug)
 $('sharingTitle').textContent=tr('分享当前视角','Share this view')
 $('ticketPlace').textContent=$('heading').textContent
 $('ticketSubtitle').textContent=$('second').textContent
 $('sharePreview').src=DATA.photos[active]
 $('linkHelp').textContent=tr('复制链接或扫码，直接打开这个机位。','Copy the link or scan to open this view.')
 $('shareNotice').textContent=''
 $('shareURL').value=url
 setButton('dismiss','x',tr('关闭','Close'))
 setButton('copyLink','copy',tr('复制链接','Copy link'),tr('复制链接','Copy link'))
 $('shareNative').hidden=typeof navigator.share!=='function'
 setButton('shareNative','share',tr('系统分享','Share'),tr('分享','Share'))
 drawQR(url);$('shareBox').showModal()
}
$('shareURL').onfocus=()=> $('shareURL').select()
$('shareURL').onclick=()=> $('shareURL').select()
$('dismiss').onclick=()=> $('shareBox').close()
$('shareBox').addEventListener('click',e=>{
 if(e.target!==$('shareBox'))return
 const r=$('shareBox').getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('shareBox').close()
})
$('copyLink').onclick=async()=>{
 let ok=false
 try{await navigator.clipboard.writeText($('shareURL').value);ok=true}catch(e){
  const t=$('shareURL');t.focus();t.select();t.setSelectionRange(0,t.value.length)
  try{ok=document.execCommand('copy')}catch(err){}
 }
 if(ok)setButton('copyLink','done',tr('已复制','Copied'),tr('已复制','Copied'))
 $('shareNotice').textContent=ok?tr('链接已复制','Link copied'):tr('请长按上方链接复制。','Press and hold the link to copy.')
}
$('shareNative').onclick=async()=>{
 try{await navigator.share({title:$('ticketPlace').textContent+' · Etihad Stadium',url:$('shareURL').value})}
 catch(e){if(e.name!=='AbortError')$('shareNotice').textContent=tr('请使用复制链接。','Use Copy link.')}
}
V.addEventListener('pointerup',()=>setTimeout(remember,0))
for(const id of ['zoomIn','zoomOut','light','reset','mode','seek','play'])$(id).addEventListener('click',()=>setTimeout(remember,0))
let wheelEnd
V.addEventListener('wheel',()=>{clearTimeout(wheelEnd);wheelEnd=setTimeout(remember,350)},{passive:true})
window.addEventListener('online',()=>{if(needsPlate())supplySculpture(true)})

// An in-memory track makes the soundtrack seekable even when a host returns only HTTP 200.
// No audio transfer during a static visit. The time spent fetching is skipped, never replayed.
// WebKit requires the first media play request inside the touch event.
const nativeTrack=/AppleWebKit/.test(navigator.userAgent)&&!/(?:Chrome|Chromium|Android|Edg\/)/.test(navigator.userAgent)
if(nativeTrack){audio.preload='none';audio.src=DATA.music}
let musicPromise=null,trackURL='',trackWaiting=false,needGesture=false
function bufferTrack(){
 if(nativeTrack)return Promise.resolve()
 if(musicPromise)return musicPromise
 musicPromise=(async()=>{
  const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),30000)
  try{
   const req=await fetch(DATA.music,{signal:ctl.signal,priority:'high'})
   if(!req.ok)throw Error('audio transfer')
   const blob=new Blob([await req.arrayBuffer()],{type:'audio/mp4'})
   if(!blob.size)throw Error('audio empty')
   const src=await new Promise((resolve,reject)=>{
    const reader=new FileReader()
    reader.onload=()=>resolve(reader.result)
    reader.onerror=()=>reject(Error('audio read'))
    reader.readAsDataURL(blob)
   })
   trackURL=src
   await new Promise((resolve,reject)=>{
    const cb=()=>{audio.removeEventListener('loadedmetadata',done);audio.removeEventListener('error',err);clearTimeout(watch)}
    const done=()=>{cb();resolve()}
    const err=()=>{cb();reject(Error('audio unsupported'))}
    const watch=setTimeout(err,11000)
    audio.addEventListener('loadedmetadata',done)
    audio.addEventListener('error',err)
    audio.preload='auto';audio.src=src;audio.load()
   })
  }finally{clearTimeout(timer)}
 })()
 musicPromise.catch(()=>{musicPromise=null})
 return musicPromise
}
async function playFrom(id){
 if(!playing||id!==runId)return
 trackWaiting=true
 try{
  if(!nativeTrack&&(!trackURL||audio.readyState<1))await bufferTrack()
  if(!playing||id!==runId)return
  const goal=clamp((performance.now()-audioBase)/1000,0,89.995)
  audio.currentTime=goal;lastSound=goal;audWatch=performance.now()
  await audio.play()
  if(!playing||id!==runId)return
  needGesture=false
  const now=clamp((performance.now()-audioBase)/1000,0,89.995)
  if(Math.abs(now-audio.currentTime)>.12)audio.currentTime=now
  audWatch=performance.now()
 }catch(err){
  if(playing&&id===runId&&err.name==='NotAllowedError'){
   needGesture=true;audio.muted=true;controlText()
   showToast(tr('点右下角扬声器开启配乐','Tap the speaker to start the music'))
  }
  throw err
 }finally{if(id===runId)trackWaiting=false}
}
function switchSound(){
 audio.muted=!audio.muted
 if(!audio.muted&&playing&&(needGesture||audio.paused)&&!trackWaiting)playFrom(runId).catch(()=>{})
 controlText();showToast(audio.muted?tr('音乐已关','Muted'):tr('音乐已开','Music on'))
}
for(const id of ['map','shirts','next','prev','seek']){
 $(id).addEventListener('pointerdown',()=>{if(!isLite&&!navigator.connection?.saveData&&!audio.muted)bufferTrack().catch(()=>{})},{once:true})
}

const touches=new Map()
let originX,originY,dragged=false,previousTap=0,prevX=0,prevY=0,lastDist=0,hadPair=false
const distance=()=>{let [a,b]=Array.from(touches.values());return b?Math.hypot(a[0]-b[0],a[1]-b[1]):0}
V.addEventListener('pointerdown',e=>{
 if(e.button!==0)return
 V.setPointerCapture(e.pointerId);touches.set(e.pointerId,[e.clientX,e.clientY]);hint(false)
 if(touches.size===1){originX=e.clientX;originY=e.clientY;dragged=false;hadPair=false}
 if(touches.size===2){lastDist=distance();hadPair=true;pause();gesturing=true;dragged=true}
})
V.addEventListener('pointermove',e=>{
 if(!touches.has(e.pointerId))return
 const [x,y]=touches.get(e.pointerId),dx=e.clientX-x,dy=e.clientY-y
 touches.set(e.pointerId,[e.clientX,e.clientY])
 if(touches.size>=2){const d=distance();if(lastDist>5&&d>5)changeScale(d/lastDist);lastDist=d;return}
 if(!dragged&&Math.hypot(e.clientX-originX,e.clientY-originY)<4)return
 pause();dragged=true;gesturing=true
 if(live()){
  const factor=1.84/Math.min(900,innerHeight)/Math.pow(zoom,.74)
  const orb=[0,2,3,4,6,18,19,25].includes(active)
  const spin=orb?-1:1
  yaw+=dx*factor*spin;tilt+=dy*factor*spin
  tilt=clamp(tilt,-1.65,1.65)
 }else if(zoom>1){panX+=dx;panY+=dy;limitPan()}
 requestPaint()
})
function finishPointer(e){
 if(!touches.has(e.pointerId))return
 touches.delete(e.pointerId)
 if(touches.size>0)return
 gesturing=false
 if(e.type==='pointerup'){
  const dx=e.clientX-originX,dy=e.clientY-originY
  if(!live()&&!hadPair&&zoom<=1&&Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.36)step(dx>0?-1:1)
  if(!dragged){
   if(performance.now()-previousTap<320&&Math.hypot(e.clientX-prevX,e.clientY-prevY)<32){previousTap=0;reset()}
   else{previousTap=performance.now();prevX=e.clientX;prevY=e.clientY;if(playing)pause()}
  }
 }
 requestPaint()
}
for(let event of ['pointerup','pointercancel','lostpointercapture'])V.addEventListener(event,finishPointer)
V.addEventListener('wheel',e=>{e.preventDefault();changeScale(Math.exp(clamp(-e.deltaY*.00142,-.35,.35)))},{passive:false})
window.addEventListener('resize',()=>{limitPan();requestPaint()})
function fallback(){
 if(problem)return
 problem=true;ready=false;flat=true;model=null;$('busy').hidden=true
 updatePhoto();document.body.classList.remove('live');clearOffsets();visualText();paint()
 showToast(tr('当前设备使用高清图集模式','Showing the high-resolution gallery'))
}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()})
async function init(){
 if(document.querySelector('[data-deed-badge],[data-deed-report]'))document.body.classList.add('hosted')
 audio.volume=.86
 startFromLink();general();labels(false);rail()
 if(navigator.connection?.saveData&&!location.search.includes('3d=1')){useLite();return}
 if(startInGallery){useLite();return}
 if(!ready&&Object.prototype.hasOwnProperty.call(DATA.monuments,active))supplySculpture()
 try{
  const r=await makeScene(canvas,f=>{
   $('busy').style.width=(f*100).toFixed(1)+'%';$('busy').setAttribute('aria-valuenow',Math.round(100*f))
  })
  if(problem)return
  model=r;ready=true;paint();if(r.check()!==0)throw Error('WebGL draw')
  syncCanvas();$('busy').hidden=true;visualText();supplySculpture();prefetchSculptures()
  if(!playing&&!panel&&active===0&&!inFocus)hint(true)
 }catch(e){console.warn('3D',e.message);fallback()}
}
init()

