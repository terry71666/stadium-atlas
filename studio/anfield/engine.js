import {PerspectiveCamera,Vector3,Matrix4} from 'three'
import {gunzipSync} from 'fflate'
import original from './scene.frag'
import ext from './exterior.glsl'
import vert from './stage.glsl'
const fragment='#version 300 es\nprecision highp float;\nprecision highp int;\n'+original
 .replace(/^.*#version 330/,'').replace('//EXTERIOR',()=>ext)
 .replace('uniform sampler2DShadow shadowMap;','')
 .replace(/float shadow\(vec3 P,[\s\S]*?float sq\(/,'float shadow(vec3 P,vec3 N){return 0.55;}\nfloat sq(')
 .replace('frag=vec4(c,1.);','c=(c-.37)*1.05+.37; c+=vec3(-.009,.003,.027)*(1.-smoothstep(0.,.53,c.g));c=mix(c,1.-.20*exp(-(c-.8)*5.),step(.8,c));frag=vec4(c,1.);')
function program(gl,vertex,fragment){
 const prog=gl.createProgram()
 for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
  const sh=gl.createShader(type)
  gl.shaderSource(sh,source);gl.compileShader(sh)
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
  gl.attachShader(prog,sh);gl.deleteShader(sh)
 }
 gl.linkProgram(prog)
 if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog))
 return prog
}
function unpack(gl,bin){
 const raw=bin[0]===31&&bin[1]===139?gunzipSync(bin):bin
 const head=new DataView(raw.buffer,raw.byteOffset,4).getUint32(0,true)
 if(head>80000||!head)throw Error('Bad scene data')
 const meta=JSON.parse(new TextDecoder().decode(raw.subarray(4,head+4)))
 let pos=head+4
 function read(n){const s=raw.subarray(pos,pos+n);pos=(pos+n+3)&~3;return s}
 function delta(n,k){
  const size=n*k,x=read(size*4),result=k===1?new Uint32Array(size):new Float32Array(size)
  for(let c=0;c<k;c++){let a=0
   for(let i=c*n,j=c;i<(c+1)*n;++i,j+=k){
    a+=x[i]|(x[i+size]<<8)|(x[i+2*size]<<16)|(x[i+3*size]<<24)
    result[j]=k===1?a:a*.0001
   }
  }
  return result
 }
 function planes(n,k,wide=false){
  let x=read(n*k*(wide?2:1))
  if(wide)x=new Uint16Array(x.buffer,x.byteOffset,n*k)
  const a=wide?new Uint16Array(n*k):new Uint8Array(n*k)
  for(let c=0;c<k;c++)for(let i=0;i<n;i++)a[i*k+c]=x[c*n+i]
  return a
 }
 function upload(target,data){
  gl.bindBuffer(target,gl.createBuffer());gl.bufferData(target,data,gl.STATIC_DRAW)
 }
 function attrib(slot,type,data,div=0){
  upload(gl.ARRAY_BUFFER,data);gl.enableVertexAttribArray(slot)
  gl.vertexAttribPointer(slot,slot===3?2:3,type,type!==gl.FLOAT,0,0)
  if(div)gl.vertexAttribDivisor(slot,div)
 }
 const batches=[]
 for(const [group,style,n,count,instances] of meta){
  const vao=gl.createVertexArray();gl.bindVertexArray(vao)
  const xyz=delta(n,3)
  attrib(0,gl.FLOAT,xyz);attrib(1,gl.BYTE,planes(n,3));attrib(2,gl.UNSIGNED_BYTE,planes(n,3))
  if(style===1||style===7)attrib(3,gl.UNSIGNED_SHORT,planes(n,2,true))
  const ix=delta(count,1);upload(gl.ELEMENT_ARRAY_BUFFER,n<65536?new Uint16Array(ix):ix)
  if(instances){
   attrib(4,gl.FLOAT,delta(instances,3),1);attrib(5,gl.UNSIGNED_BYTE,planes(instances,3),1)
  }
  batches.push({group,style,count,instances,vao,type:n<65536?gl.UNSIGNED_SHORT:gl.UNSIGNED_INT})
 }
 gl.bindVertexArray(null)
 if(pos!==raw.byteLength)throw Error('Incomplete model')
 return batches
}
export async function initStage(canvas,progress,onLoss){
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,depth:true,stencil:false,preserveDrawingBuffer:false,powerPreference:'high-performance'})
 if(!gl)throw Error('WebGL 2 unavailable')
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();onLoss()})
 const small=matchMedia('(pointer:coarse)').matches||Math.min(screen.width,screen.height)<700
 const atlas=small?'texture-mobile.webp':'texture.webp'
 const files=['stands.gz','entrance.gz','inside.gz','streets.gz','touchline.gz',atlas]
 const sizes=__FILE_SIZES__
 const total=files.reduce((x,f)=>x+sizes[f],0),done={}
 function report(f,n){done[f]=n;progress(Math.min(96,Math.floor(Object.values(done).reduce((a,b)=>a+b,0)*96/total)))}
 async function load(f){
  for(let tries=0;;tries++)try{
   const r=await fetch(f,tries?{cache:'reload'}:{})
   if(!r.ok)throw Error(f)
   if(!r.body){const x=new Uint8Array(await r.arrayBuffer());report(f,x.length);return x}
   const reader=r.body.getReader(),parts=[]
   let count=0
   while(true){const {done,value}=await reader.read();if(done)break;parts.push(value);count+=value.length;report(f,count)}
   const array=new Uint8Array(count);let offset=0
   for(const part of parts){array.set(part,offset);offset+=part.length}
   if(count===0)throw Error('empty')
   return array
  }catch(e){if(tries)throw e}
 }
 const resources=Promise.all(files.map(async file=>{
  const raw=await load(file)
  if(file===atlas){
   const blob=new Blob([raw],{type:'image/webp'})
   if(typeof createImageBitmap==='function')try{return await createImageBitmap(blob,{premultiplyAlpha:'none',colorSpaceConversion:'none'})}catch{}
   const pic=new Image();pic.src=URL.createObjectURL(blob);await pic.decode();URL.revokeObjectURL(pic.src);return pic
  }
  return unpack(gl,raw)
 }))
 const prog=program(gl,vert,fragment);gl.useProgram(prog)
 const un={}
 for(const k of ['VP','eye','room','exposure','sun','mode','seats','atlas','noiseMap','tick'])un[k]=gl.getUniformLocation(prog,k)
 gl.uniform3fv(un.sun,new Vector3(.343,-.96,.671).normalize().toArray())
 gl.uniform1i(un.noiseMap,1);gl.uniform1i(un.atlas,0)
 gl.clearColor(.046,.062,.102,1);gl.enable(gl.DEPTH_TEST)
 gl.depthFunc(gl.LESS);gl.disable(gl.CULL_FACE)
 gl.vertexAttrib3f(5,1,1,1)
 const objects=await resources
 const img=objects.pop(),batches=objects.flat()
 gl.activeTexture(gl.TEXTURE0)
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);img.close?.()
 gl.generateMipmap(gl.TEXTURE_2D)
 const aniso=gl.getExtension('EXT_texture_filter_anisotropic')
 if(aniso)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(small?4:8,gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 const noise=new Uint8Array(512*512);let seed=1892
 for(let j=0;j<noise.length;j++){seed=(seed*1664525+1013904223)>>>0;noise[j]=seed>>>24}
 gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,512,512,0,gl.RED,gl.UNSIGNED_BYTE,noise);gl.generateMipmap(gl.TEXTURE_2D)
 for(let i=0;i<2;i++){
  gl.activeTexture(gl.TEXTURE0+i)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
 }
 const cam=new PerspectiveCamera(60,1,.03,1500),vp=new Matrix4(),target=new Vector3()
 function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight
  const scale=Math.min(small?1.8:2,window.devicePixelRatio||1,Math.sqrt((small?1280000:3000000)/(w*h)))
  canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale))
  gl.viewport(0,0,canvas.width,canvas.height);cam.aspect=w/h
 }
 function render({p,q,fov,idx,roll=0,gain=1,t=0}){
  const inside=idx===1||idx===2,overhead=idx===11
  const outside={13:'Main Entrance',14:'Shankly Gates',15:'Champions Wall'}[idx]
  cam.position.fromArray(p);cam.lookAt(target.fromArray(q))
  if(roll)cam.rotateZ(roll)
  cam.fov=fov;cam.near=overhead?1.3:inside?.025:[3,4,8,14,15,16].includes(idx)?.038:.24
  cam.updateProjectionMatrix();cam.updateMatrixWorld()
  vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  gl.uniformMatrix4fv(un.VP,false,vp.elements);gl.uniform1i(un.room,+inside)
  gl.uniform3f(un.eye,p[0]+(inside?65:0),-p[2]+(inside?8:0),p[1]-(inside?.1:0))
  gl.uniform1f(un.tick,t);gl.uniform1f(un.exposure,gain)
  for(const {group,style,count,instances,vao,type} of batches){
   if((group==='Dressing room')!==inside)continue
   if(outside&&group!==outside&&!['Terraces','Stanley Park','Plaza'].includes(group))continue
   if(!outside&&!overhead&&['Main Entrance','Shankly Gates','Champions Wall','Terraces','Stanley Park','Plaza'].includes(group))continue
   if(group==='Corner ball'&&idx!==8)continue
   gl.bindVertexArray(vao)
   gl.uniform1i(un.mode,style);gl.uniform1i(un.seats,+(instances!==0))
   if(instances)gl.drawElementsInstanced(gl.TRIANGLES,count,type,0,instances)
   else gl.drawElements(gl.TRIANGLES,count,type,0)
  }
  gl.bindVertexArray(null)
 }
 resize()
 if(gl.isContextLost()||gl.getError()!==gl.NO_ERROR)throw Error('3D resources unavailable')
 return {resize,render}
}

