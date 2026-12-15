from craft import *
try:
 import moderngl as gl
except ImportError:
 gl=None  # The camera definitions and GLB exporter only need NumPy.
from dataclasses import dataclass
def view(o,r,roll=0):
 u=unit(r-o);a=unit(np.cross(u,Z))
 if np.linalg.norm(a)<.001:a=X
 a=a*math.cos(roll)+np.cross(a,u)*math.sin(roll);b=np.cross(a,u)
 m=np.eye(4);m[:3,:3]=[a,b,-u];m[:3,3]=-m[:3,:3]@o
 return m
def proj(fov,A,n=.09,far=4200):
 f=1/math.tan(fov*pi/360);return np.array([[f/A,0,0,0],[0,f,0,0],[0,0,(far+n)/(n-far),2*far*n/(n-far)],[0,0,-1,0.]])
@dataclass
class Cam:
 eye:object
 target:object
 fov:float=64
 night:float=0
 zone:str='all'
 gain:float=1.0
 roll:float=0
nearZones={'locker':1,'tunnel':2,'press':3,'museum':4,'club':5}
outdoor=['bowl','field','bench','roof','shell','campus','city','steel','bronzes','ball']
sceneSet={'all':outdoor,'plaza':['campus','shell','steel','bronzes','roof','city','bowl'],'stadium':['bowl','field','bench','roof','shell','ball'],'tunnel':['bowl','field','bench','roof','shell','tunnel'],'club':['club','tunnel','field','bowl','roof','bench'],'roof':outdoor}
def setu(p,name,val):
 if name not in p:return
 if isinstance(val,np.ndarray):
  if val.ndim==2:p[name].write(val.T.astype('f').tobytes());return
  val=tuple(map(float,val))
 p[name].value=val
quad="""#version 330
out vec2 st;
void main(){st=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(st*2.-1.,0.,1.);}"""
vsShadow="""#version 330
in vec3 position,shift,dilate;
in vec2 rotate2;
uniform mat4 VP;
void main(){vec3 q=position*dilate;vec3 p=vec3(q.xy*rotate2.x+vec2(-q.y,q.x)*rotate2.y,q.z)+shift;gl_Position=VP*vec4(p,1.);}"""
blur="""#version 330
in vec2 st;out vec4 frag;
uniform sampler2D pic;
void main(){vec3 col=vec3(0.);
for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)col+=clamp(texture(pic,st+vec2(i,j)*1.64/textureSize(pic,0)).rgb-.91,0.,10.);
frag=vec4(col/9.,1.);}"""
class Engine:
 def __init__(self,w=540,h=960,ss=1,sunDir=(.921,-.516,.831),res=4096):
  self.w=w;self.h=h;self.aspect=w/h;self.ss=ss;self.cardKey=None
  self.c=c=gl.create_standalone_context(require=330)
  self.p=p=c.program(vertex_shader=Path('surface.vert').read_text(),fragment_shader=Path('surface.frag').read_text())
  self.post=post=c.program(vertex_shader=quad,fragment_shader=Path('grade.frag').read_text());self.final=c.vertex_array(post,[])
  self.bl=bl=c.program(vertex_shader=quad,fragment_shader=blur);self.glow=c.vertex_array(bl,[])
  self.sun=sun=unit(np.array(sunDir));self.sh=sh=c.program(vertex_shader=vsShadow,fragment_shader='#version 330\nvoid main(){}')
  self.shadow=c.depth_texture((res,res));self.shadow.repeat_x=self.shadow.repeat_y=False
  self.fbshadow=c.framebuffer([],self.shadow)
  self.raw=raw=c.texture((w*ss,h*ss),4,dtype='f2');self.depth=depth=c.depth_texture(raw.size)
  depth.compare_func='';depth.filter=gl.NEAREST,gl.NEAREST
  self.scene=c.framebuffer([raw],depth)
  self.bright=bright=c.texture((w//4,h//4),4,dtype='f2')
  for tx in [depth,raw,bright]:tx.repeat_x=tx.repeat_y=False
  self.fbbright=c.framebuffer([bright])
  self.result=c.simple_framebuffer((w,h),components=4)
  self.grain=c.texture((512,512),1,np.random.default_rng(1894).integers(0,256,(512,512),dtype='u1').tobytes());self.grain.build_mipmaps()
  self.atlas=c.texture((AT,AT),4,Image.open(D/'atlas.png').tobytes());self.atlas.build_mipmaps();self.atlas.anisotropy=8
  self.overlay=c.texture((1080,1920),4);self.overlay.repeat_y=False
  self.reflections=[]
  for a in range(2):
   rt=c.texture((w,h),4,dtype='f2');rt.repeat_x=rt.repeat_y=False
   self.reflections.append(c.framebuffer([rt],c.depth_renderbuffer((w,h))))
   rt.use(7+a);setu(p,'refl'+str(a+1),7+a)
  setu(p,'dimensions',(w*ss,h*ss))
  self.volumes={}
  path=D/'volumes.json'
  if path.exists():
   for k,(lo,hi,step) in json.loads(path.read_text()).items():
    if not (D/('ao-'+k+'.npy')).exists():continue
    data=np.load(D/('ao-'+k+'.npy'));tx=c.texture3d(data.shape[:3][::-1],3,data.tobytes(),alignment=1)
    tx.repeat_x=tx.repeat_y=tx.repeat_z=False
    self.volumes[k]=(tx,np.array(lo),np.array(hi),float(step))
  self.empty=c.texture3d((1,1,2),3,bytes([255]*6),alignment=1)
  setu(p,'visibility',9)
  self.vas={};self.bufs=[];self.shaders=[]
  self.info,self.inst=json.loads((D/'groups.json').read_text())
  bb={};identity=np.array([[0,0,0,1,0,1,1,1,1,1,1]],'f')
  def add(name,kind,I):
   if kind not in bb:
    A=c.buffer(np.load(D/(kind+'.v.npy')));B=c.buffer(np.load(D/(kind+'.i.npy')));bb[kind]=(A,B);self.bufs.extend([A,B])
   A,B=bb[kind];C=c.buffer(I);self.bufs.append(C)
   va=c.vertex_array(p,[(A,'3f 3f 3f 2f 1f 1f','position','normal','colour','texcoord','type','ao'),(C,'3f 2f 3f 3f /i','shift','rotate2','dilate','dye')],B)
   self.vas.setdefault(name,[]).append((va,len(I)))
   if name in outdoor or name=='tunnel':
    v=c.vertex_array(sh,[(A,'3f 40x','position'),(C,'3f 2f 3f 12x /i','shift','rotate2','dilate')],B)
    self.shaders.append((v,len(I)))
  for name in self.info:
   if not name.startswith('_'):add(name,name,identity)
  for key in self.inst:
   a,b=key.split('__');add(a,b,np.load(D/(key+'.npy')))
  self.fbshadow.use();self.fbshadow.clear(depth=1)
  c.enable(gl.DEPTH_TEST)
  v=view(sun*400,O);P=np.diag([1/192,1/192,-1/450,1]);P[2,3]=-400/450
  setu(sh,'VP',P@v);setu(p,'lightVP',P@v)
  for va,n in self.shaders:va.render(instances=n)
  for k in [p,post]:setu(k,'sun',sun);setu(k,'grain',2)
  for i,tx in enumerate([self.atlas,self.shadow,self.grain,raw,depth,bright,self.overlay]):tx.use(i)
  for name,i in [('atlas',0),('sunDepth',1)]:setu(p,name,i)
  for name,i in [('pic',3),('depthTex',4),('bloom',5),('overlay',6),('aspect',w/h),('saturation',1.043),('ss',ss)]:setu(post,name,i)
  setu(bl,'pic',3);c.finish()
 def frame(self,cam,t=0,titles=False):
  c=self.c;pr=self.p;po=self.post
  eye=np.asarray(cam.eye);V=view(eye,np.asarray(cam.target),cam.roll);room=nearZones.get(cam.zone,0)
  nz=.037 if room or cam.zone in ('stadium','plaza') else (.5 if eye[2]>48 else .06)
  opacity=slide=shade=0;fade=1.
  if titles:
   from letters import layout,card
   key,opacity,slide,shade,fade=layout(t)
   if key!=self.cardKey:
    self.overlay.write(card(key).tobytes());self.cardKey=key
  tx,lo,hi,step=self.volumes.get(cam.zone,(self.empty,O,np.ones(3),.0))
  tx.use(9)
  for k,v in [('vlo',lo),('vhi',hi),('vox',step)]:setu(pr,k,v)
  self.scene.use();self.scene.clear(.17,.23,.4,1,depth=1)
  c.enable(gl.DEPTH_TEST);c.depth_func='<='
  for p in [pr,po]:
   setu(p,'room',room);setu(p,'night',float(cam.night))
  for k,v in [('VP',proj(cam.fov,self.aspect,nz)@V),('eye',eye),('tick',float(t))]:setu(pr,k,v)
  focus=np.linalg.norm(eye-cam.target)
  iris=.00108
  if cam.zone=='plaza':iris=.00438 if focus<18 else .0013
  if cam.zone=='locker':iris=.00439 if focus<4.09 else .00124
  if cam.zone in ('club','press','museum'):iris=.004 if focus<3 else .00187
  if cam.zone=='stadium':iris=.00941 if focus<1 else .00528 if focus<5 else .00314 if focus<10 else .00089
  if cam.zone=='tunnel':iris=.00052
  if cam.zone=='all':iris=.003064
  if cam.zone=='stadium' and focus<1:focus-=.065
  setu(po,'focal',float(focus));setu(po,'iris',iris)
  for k,v in [('right',V[0,:3]),('up',V[1,:3]),('forward',-V[2,:3]),('nearZ',nz),('zoom',math.tan(cam.fov*pi/360)),('ex',cam.gain),('opacity',opacity),('slide',slide),('fade',fade),('screen',shade)]:setu(po,k,v)
  if room==2:
   for mirror,sign in zip(self.reflections,[1,-1]):
    mirror.use();mirror.clear(.27,.387,.5,1.,depth=1)
    H=np.diag([1.,-1.,1.,1.]);H[1,3]=sign*3.715
    setu(pr,'VP',proj(cam.fov,self.aspect,nz)@V@H)
    setu(pr,'eye',(H@np.r_[eye,1.])[:3]);setu(pr,'mirrorPass',float(sign))
    for label in sceneSet['tunnel']:
     for va,n in self.vas.get(label,[]):va.render(instances=n)
   self.scene.use();setu(pr,'VP',proj(cam.fov,self.aspect,nz)@V);setu(pr,'eye',eye);setu(pr,'mirrorPass',0.)
  for name in sceneSet.get(cam.zone,[cam.zone]):
   for va,n in self.vas.get(name,[]):va.render(instances=n)
  if eye[2]<1.25 and cam.zone=='stadium':
   for va,n in self.vas.get('fibres',[]):va.render(instances=n)
  c.disable(gl.DEPTH_TEST);self.fbbright.use();self.glow.render(vertices=3)
  self.result.use();self.final.render(vertices=3)
  return self.result.read(components=3,alignment=1)
 def photo(self,cam,t=0,titles=False):
  return Image.frombytes('RGB',(self.w,self.h),self.frame(cam,t,titles)).transpose(Image.Transpose.FLIP_TOP_BOTTOM)
 def end(self):self.c.release()
def sheet(frames,to,cols=4,w=221):
 board=None
 for i,(lab,im) in enumerate(frames):
  h=round(w*im.height/im.width)
  if board is None:board=Image.new('RGB',((w+3)*cols,(h+3)*((len(frames)+cols-1)//cols)),'#161e2a')
  x=(w+3)*(i%cols);y=(h+3)*(i//cols)
  board.paste(im.resize((w,h),Image.Resampling.LANCZOS),(x,y))
  dr=ImageDraw.Draw(board);dr.rectangle((x,y,x+46,y+18),'#030a11');dr.text((x+2,y+1),str(lab),font=font(13,'reg'),fill='white')
 if board:board.save(to,quality=94)
def check():
 cams=[
 Cam([168,-201,212],[2,0,18],71,.0),Cam([0,-15,158],[0,0,0],63,.1),
 Cam([145,3,12],[94,0,21],62,.21,'plaza'),Cam([168,-130,26],[89,-54,23],62,.84,'plaza',1.35),
 Cam([-32,-3,1.55],[38,0,12],69,0,'stadium'),Cam([0,-48,1.9],[0,38,14],61,.77,'stadium'),
 Cam([-38,1,2.1],[-47,-10,2.2],72,.15,'stadium'),
 Cam([31,48,1.2],[35,54,1.04],76,.1,'stadium'),
 Cam([16,-63,11],[-7,-23,8],72,.05,'stadium'),Cam([3.2,-54,1.78],[0,1,5],67,.76,'stadium'),
 Cam([-86,18,32],[1,14,6],82,.21,'stadium'),Cam([150,112,286],[0,0,19],66,.87,'all',1.2)]
 e=Engine(384,684,1)
 frames=[];t=time.time()
 for i,cam in enumerate(cams):
  im=e.photo(cam);im.save(D/f't{i}.jpg',quality=94)
  frames.append((i,im))
 print('sec/frame',(time.time()-t)/len(cams),flush=True)
 sheet(frames,D/'qa.jpg',4,273)
if __name__=='__main__':check()
