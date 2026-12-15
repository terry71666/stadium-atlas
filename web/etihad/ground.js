/* Z-up interactive stadium. Instanced chairs, a single sun pass and baked directional probes. */
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],unit=a=>{let x=Math.max(.000001,Math.sqrt(dot(a,a)));return a.map(y=>y/x)};
const mul=(a,t)=>a.map(x=>x*t),add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]);
function matrix(a,b){
 let c=new Float32Array(16);
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)c[i+j*4]+=a[i+k*4]*b[k+j*4];
 return c
}
function look(cam,ratio){
 const eye=cam.o,dir=unit(sub(cam.p,eye)),base=unit(cross(dir,[0,0,1])),r=cam.r||0,
 rt=add(mul(base,Math.cos(r)),mul(cross(base,dir),Math.sin(r))),up=cross(rt,dir);
 const v=[rt[0],up[0],-dir[0],0,rt[1],up[1],-dir[1],0,rt[2],up[2],-dir[2],0,-dot(rt,eye),-dot(up,eye),dot(dir,eye),1];
 const n=eye[2]>48?.52:.034,f=4200,tan=Math.tan(cam.f*Math.PI/360)*(ratio>.87?Math.max(.744,1-(ratio-.87)*.35):Math.max(1,Math.pow(.5625/ratio,.85)));
 const pj=[1/(ratio*tan),0,0,0,0,1/tan,0,0,0,0,(f+n)/(n-f),-1,0,0,2*n*f/(n-f),0];
 return {rt,up,dir,tan,vp:matrix(pj,v)}
}
// The two base bundles are shared by every stop. Sculpture meshes have their own byte budget.
const meshStore=new Map(),fetching=new Map()
async function fetchMeshPack(key,report=()=>{},urgency='auto'){
 if(fetching.has(key))return fetching.get(key)
 const pack=DATA.packages[key]
 const req=(async()=>{
  for(let attempt=0;attempt<2;attempt++){
   const control=new AbortController(),timeout=setTimeout(()=>control.abort(),attempt?36000:22500)
   try{
    const res=await fetch(pack.file,{signal:control.signal,cache:attempt?'reload':'default',priority:urgency})
    if(!res.ok)throw Error('mesh HTTP '+res.status)
    let u
    if(res.body&&res.body.getReader){
     u=new Uint8Array(pack.size)
     let v=0
     const reader=res.body.getReader()
     for(;;){
      const r=await reader.read()
      if(r.done)break
      if(v+r.value.length>u.length)throw Error('mesh overflow')
      u.set(r.value,v);v+=r.value.length;report(v/pack.size)
     }
     if(v!==u.length)throw Error('mesh byte count')
    }else{u=new Uint8Array(await res.arrayBuffer())}
    if(u.length!==pack.size)throw Error('mesh incomplete')
    if(window.crypto?.subtle){
     const b=await crypto.subtle.digest('SHA-256',u)
     const sum=Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('')
     if(sum!==pack.hash)throw Error('mesh digest')
    }
    for(const [name,[p,l]] of Object.entries(pack.parts))meshStore.set(name,u.subarray(p,p+l))
    report(1);return
   }catch(err){
    if(attempt||!navigator.onLine)throw err
    await new Promise(r=>setTimeout(r,450))
   }finally{clearTimeout(timeout)}
  }
 })()
 fetching.set(key,req)
 try{await req}catch(e){fetching.delete(key);throw e}
}
async function loadBase(progress){
 let a=0,b=0
 progress(.025)
 await Promise.all([fetchMeshPack('grounds',v=>{a=v;progress(.03+.37*a+.15*b)},'high'),fetchMeshPack('rooms',v=>{b=v;progress(.03+.37*a+.15*b)},'high')])
}
function unbox(key){
 const input=meshStore.get(key)
 if(!input)throw Error('missing geometry')
 const plain=fflate.gunzipSync(input)
 meshStore.delete(key)
 return plain
}

function field32(src,off,len,dest,stride,loc,scale){
 let v=0
 for(let i=0;i<len;i++,loc+=stride){
  let k=i+off,x=src[k]|src[k+len]<<8|src[k+2*len]<<16|src[k+3*len]<<24;
  v+=(x>>>1)^-(x&1);dest[loc]=v/scale
 }
}
function meshdata(key,a){
 const [n,l,rate]=a,plain=unbox(key);
 const buf=new ArrayBuffer(n*24),b=new Uint8Array(buf),f=new Float32Array(buf)
 for(let j=0;j<3;j++)field32(plain,4*j*n,n,f,6,j,rate)
 for(let j=0;j<12;j++){
  let off=(12+j)*n,v=0;
  for(let i=0;i<n;i++)b[24*i+12+j]=v=(v+plain[i+off])&255
 }
 const idx=n<65535?new Uint16Array(l):new Uint32Array(l)
 field32(plain,n*24,l,idx,1,0,1)
 return [b,idx]
}
function copies(key,n){
 const a=unbox(key),val=new Uint8Array(a.length);
 for(let c=0;c<44;c++)for(let j=0;j<n;j++)val[j*44+c]=a[c*n+j]
 return new Float32Array(val.buffer)
}
const nextPaint=()=>new Promise(resolve=>setTimeout(resolve,2));
async function makeScene(canvas,progress) {
 const g=canvas.getContext('webgl2',{antialias:true,depth:true,alpha:false,stencil:false,premultipliedAlpha:false,powerPreference:'high-performance'})
 if(!g)throw Error('webgl2 unavailable')
 const geo={},groups={},volumes={},objects=[]
 const fine=matchMedia('(pointer:fine)').matches&&innerWidth>820
 const shader=(type,s)=>{
  const q=g.createShader(type);g.shaderSource(q,s);g.compileShader(q)
  if(!g.getShaderParameter(q,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(q))
  return q
 }
 function program(v,f){
  const p=g.createProgram();g.attachShader(p,shader(g.VERTEX_SHADER,v));g.attachShader(p,shader(g.FRAGMENT_SHADER,f))
  ;['position','normal','colour','texcoord','type','ao','shift','rotate2','dilate','dye'].forEach((x,i)=>g.bindAttribLocation(p,i,x))
  g.linkProgram(p)
  if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p))
  const cache={},loc=name=>cache[name]||(cache[name]=g.getUniformLocation(p,name))
  return {use:()=>g.useProgram(p),i:(key,v)=>g.uniform1i(loc(key),v),f:(key,v)=>g.uniform1f(loc(key),v),v3:(key,v)=>g.uniform3fv(loc(key),v),v2:(key,v)=>g.uniform2fv(loc(key),v),mat:(key,v)=>g.uniformMatrix4fv(loc(key),false,v)}
 }
 const preview=new Image();preview.src=DATA.atlas
 const alloy=program(GLSL.vertex,GLSL.alloy),main=program(GLSL.vertex,GLSL.surface),sky=program(GLSL.plane,GLSL.sky),depth=program(GLSL.shadowV,GLSL.shadowF)
 await Promise.all([preview.decode(),loadBase(progress)]);progress(.57)
 function tx(id,dim=g.TEXTURE_2D,wrap=g.CLAMP_TO_EDGE,filter=g.LINEAR){
  const ob=g.createTexture();objects.push(ob);g.activeTexture(g.TEXTURE0+id);g.bindTexture(dim,ob)
  for(let k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(dim,k,wrap)
  if(dim===g.TEXTURE_3D)g.texParameteri(dim,g.TEXTURE_WRAP_R,wrap)
  g.texParameteri(dim,g.TEXTURE_MIN_FILTER,filter);g.texParameteri(dim,g.TEXTURE_MAG_FILTER,g.LINEAR)
  return ob
 }
 g.pixelStorei(g.UNPACK_ALIGNMENT,1)
 tx(0,g.TEXTURE_2D,g.CLAMP_TO_EDGE,g.LINEAR_MIPMAP_LINEAR)
 g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE)
 g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,preview);g.generateMipmap(g.TEXTURE_2D)
 const aniso=g.getExtension('EXT_texture_filter_anisotropic')
 if(aniso)g.texParameterf(g.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,g.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))
 let seed=1894
 const noise=new Uint8Array(512*512)
 for(let i=0;i<noise.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;noise[i]=seed>>>24}
 tx(2,g.TEXTURE_2D,g.REPEAT,g.LINEAR_MIPMAP_LINEAR);g.texImage2D(g.TEXTURE_2D,0,g.R8,512,512,0,g.RED,g.UNSIGNED_BYTE,noise);g.generateMipmap(g.TEXTURE_2D)
 for(const [key,[lo,hi,vox,x,y,z]] of Object.entries(DATA.geo.occ)){
  const token=tx(3,g.TEXTURE_3D)
  g.texImage3D(g.TEXTURE_3D,0,g.RGB8,x,y,z,0,g.RGB,g.UNSIGNED_BYTE,unbox(key+'-probe'))
  volumes[key]={lo,hi,vox,token}
 }
 const buf=(kind,array)=>{
  const b=g.createBuffer();g.bindBuffer(kind,b);g.bufferData(kind,array,g.STATIC_DRAW);return b
 }
 const attr=(i,n,t,stride,offset,norm=false,per=0)=>{
  g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,t,norm,stride,offset);g.vertexAttribDivisor(i,per)
 }
 const base=new Float32Array([0,0,0,1,0,1,1,1,1,1,1])
 function collect(key,m,data,onlyMotion=false){
  const vao=g.createVertexArray();g.bindVertexArray(vao)
  g.bindBuffer(g.ARRAY_BUFFER,m.vbo);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,m.ibo);
  attr(0,3,g.FLOAT,24,0);attr(1,3,g.BYTE,24,12,true);attr(2,3,g.UNSIGNED_BYTE,24,16,true)
  attr(3,2,g.UNSIGNED_SHORT,24,20,true);attr(4,1,g.UNSIGNED_BYTE,24,15);attr(5,1,g.UNSIGNED_BYTE,24,19,true)
  buf(g.ARRAY_BUFFER,data)
  attr(6,3,g.FLOAT,44,0,false,1);attr(7,2,g.FLOAT,44,12,false,1);attr(8,3,g.FLOAT,44,20,false,1);attr(9,3,g.FLOAT,44,32,false,1)
  g.bindVertexArray(null)
  ;(groups[key]||(groups[key]=[])).push({vao,count:m.count,type:m.type,num:data.length/11,onlyMotion})
 }
 let done=0,total=Object.keys(DATA.geo.geo).length
 for(let [key,e] of Object.entries(DATA.geo.geo)){
  if(key==='steel'||key==='bronzes')continue
  const [va,idx]=meshdata(key,e)
  const item={vbo:buf(g.ARRAY_BUFFER,va),ibo:buf(g.ELEMENT_ARRAY_BUFFER,idx),count:idx.length,type:idx.BYTES_PER_ELEMENT===2?g.UNSIGNED_SHORT:g.UNSIGNED_INT}
  geo[key]=item
  if(!key.startsWith('_'))collect(key,item,base)
  progress(.57+.25*(++done)/total)
  if(va.length>500000)await nextPaint()
 }
 for(let [key,n] of Object.entries(DATA.geo.copies)){
  const [group,kind]=key.split('__');if(group==='bronzes')continue
  const values=copies(key,n)
  if(kind==='_chair'){
   collect(group,geo[kind],values,'detail')
   collect(group,geo._far,values,'draft')
  }else collect(group,geo[kind],values,kind==='_tree'?'trees':kind==='_race'?'bench':'')
 }
 function installSculpture(key){
  if(geo[key])return
  if(!['steel','bronzes'].includes(key))throw Error('Unknown object')
  const [va,idx]=meshdata(key,DATA.geo.geo[key])
  g.bindVertexArray(null)
  const item={vbo:buf(g.ARRAY_BUFFER,va),ibo:buf(g.ELEMENT_ARRAY_BUFFER,idx),count:idx.length,type:idx.BYTES_PER_ELEMENT===2?g.UNSIGNED_SHORT:g.UNSIGNED_INT}
  geo[key]=item;collect(key,item,base)
  if(key==='bronzes'){
   const name='bronzes___tree'
   collect('bronzes',geo._tree,copies(name,DATA.geo.copies[name]),'trees')
  }
  if(g.getError()!==0)throw Error('sculpture upload')
 }

 const paint=(names,fast,cam)=>{
  for(let name of names)for(let b of groups[name]||[]){
   if(b.onlyMotion==='detail'&&(fast||cam.z==='all'))continue
   if(b.onlyMotion==='draft'&&!fast&&cam.z!=='all')continue
   if(b.onlyMotion==='trees'&&fast&&name==='city')continue
   if(b.onlyMotion==='bench'&&fast&&cam.z!=='stadium')continue
   g.bindVertexArray(b.vao);g.drawElementsInstanced(g.TRIANGLES,b.count,b.type,0,b.num)
  }
  g.bindVertexArray(null)
 }
 progress(.81);await nextPaint()
 const span=fine?3072:(navigator.deviceMemory&&navigator.deviceMemory<=3?1024:2048)
 const target=g.createFramebuffer(),shadow=tx(1);
 g.texImage2D(g.TEXTURE_2D,0,g.DEPTH_COMPONENT24,span,span,0,g.DEPTH_COMPONENT,g.UNSIGNED_INT,null)
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE)
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_COMPARE_FUNC,g.LEQUAL)
 g.bindFramebuffer(g.FRAMEBUFFER,target)
 g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,shadow,0)
 g.drawBuffers([g.NONE]);g.readBuffer(g.NONE)
 if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('depth target')
 g.viewport(0,0,span,span);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.clear(g.DEPTH_BUFFER_BIT)
 depth.use();depth.mat('VP',DATA.lightVP);paint(DATA.sets.all.concat(['tunnel']),true,{z:'all'})
 g.bindFramebuffer(g.FRAMEBUFFER,null)
 sky.use();sky.i('grain',2);sky.v3('sun',DATA.sun)
 main.use();main.i('atlas',0);main.i('sunDepth',1);main.i('grain',2);main.i('visibility',3)
 main.mat('lightVP',DATA.lightVP);main.v3('sun',DATA.sun)
 const z0=[0,0,0],z1=[1,1,1];let prevRoom=''
 const render=(c,tm,motion=false)=>{
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h||g.isContextLost())return
  const px=Math.min(devicePixelRatio||1,fine?1.65:2.12,Math.sqrt((motion?(fine?1440000:735000):(fine?2420000:1310000))/(w*h)))
  const W=Math.round(w*px),H=Math.round(h*px)
  if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
  g.viewport(0,0,W,H)
  const u=look(c,W/H),r=DATA.near[c.z]||0
  g.clearColor(.016,.048,.101,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT)
  if(!r||r===2){
   g.disable(g.DEPTH_TEST)
   sky.use();sky.v3('right',u.rt);sky.v3('up',u.up);sky.v3('forward',u.dir)
   sky.f('aspect',W/H);sky.f('zoom',u.tan);sky.f('night',c.n);sky.f('ex',c.g)
   g.drawArrays(g.TRIANGLES,0,3)
  }
  main.use();g.enable(g.DEPTH_TEST)
  main.mat('VP',u.vp);main.v3('eye',c.o);main.f('tick',tm);main.f('ex',c.g);main.f('night',c.n)
  main.v2('dimensions',[W,H]);main.i('room',r)
  if(prevRoom!==c.z){
   prevRoom=c.z
   const field=volumes[c.z];main.f('vox',field?field.vox:0);main.v3('vlo',field?field.lo:z0);main.v3('vhi',field?field.hi:z1)
   if(field){g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_3D,field.token)}
  }
  const layers=DATA.sets[c.z]||[c.z];
  paint(layers.filter(k=>k!=='steel'&&k!=='bronzes'),motion,c);
  const works=c.z==='plaza'?layers.filter(k=>k==='steel'||k==='bronzes'):[];
  if(works.length){
   alloy.use();alloy.i('atlas',0);alloy.i('grain',2);
   alloy.mat('VP',u.vp);alloy.v3('eye',c.o);alloy.f('night',c.n);alloy.f('ex',c.g);
   paint(works,motion,c);
  }
 }
 progress(.98)
 if(g.getError()!==0)throw Error('model upload')
 return {render,installSculpture,check:()=>g.getError(),lost:()=>g.isContextLost()}
}

