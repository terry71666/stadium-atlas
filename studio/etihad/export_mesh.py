"""glTF 2.0. Editable, self-contained, no extensions required. Metres."""
from route import *
NAME='etihad'
import struct,io
from scipy.spatial.transform import Rotation
from rooms import angle,KITS
from extra import EXTRA
G=dict(asset=dict(version='2.0',generator='Etihad Stadium | Independent architectural study'),scene=0,scenes=[dict(nodes=[],name='Etihad Stadium')],nodes=[],meshes=[],cameras=[],materials=[],images=[],textures=[dict(source=0,sampler=0)],samplers=[dict(wrapS=33071,wrapT=33071,magFilter=9729,minFilter=9987)],buffers=[{}],bufferViews=[],accessors=[])
data=bytearray()
def block(b,target=None):
 d=dict(buffer=0,byteOffset=len(data),byteLength=len(b))
 if target:d['target']=target
 data.extend(b);data.extend(bytes(-len(data)%4));G['bufferViews'].append(d);return len(G['bufferViews'])-1
def arr(a,typ,comp,normalized=False,extent=False):
 d=dict(bufferView=block(a.tobytes(),34963 if typ=='SCALAR' else 34962),componentType=comp,count=len(a),type=typ)
 if extent:d.update(min=a.min(axis=0).tolist(),max=a.max(axis=0).tolist())
 if normalized:d['normalized']=True
 G['accessors'].append(d);return len(G['accessors'])-1
def node(s,parent=None,**kw):
 i=len(G['nodes']);G['nodes'].append(dict(name=s,**kw))
 if parent==None:G['scenes'][0]['nodes'].append(i)
 else:G['nodes'][parent].setdefault('children',[]).append(i)
 return i
def materials():
 def add(n,r,m=.025,uv=False,lit=None):
  mat=dict(name=n,pbrMetallicRoughness=dict(metallicFactor=m,roughnessFactor=r),doubleSided=True)
  if uv:mat['pbrMetallicRoughness']['baseColorTexture']=dict(index=0);mat.update(alphaMode='MASK',alphaCutoff=.395)
  if lit:mat.update(emissiveFactor=lit)
  G['materials'].append(mat)
 add('Architectural finishes',.79)
 add('Metals and brushed steel',.36,.52)
 add('Glazing',.18,.32)
 add('Blue seating',.51,.075)
 add('Insignia, lettering and fabric prints',.64,.01,True)
 add('Mown pitch | 105 x 68 m',.94,0,True)
 add('Lightboxes',.39,.02,False,[.65,.72,.89])
 add('Welded steel',.32,.62)
 add('Patinated bronze',.49,.47)
 add('Polished trophies',.193,.54)
 add('Textiles',.91,0)
 add('Tunnel Club | observation pane',.154,.12)
 G['materials'][-1].update(alphaMode='BLEND')
 G['materials'][-1]['pbrMetallicRoughness']['baseColorFactor']=[.79,.91,1.,.118]
def tex():
 im=Image.open((work if (work/'atlas.png').exists() else D)/'atlas.png').convert('RGBA')
 table=json.loads((D/'atlas.json').read_text())
 x,y,w,h=np.rint(np.array(table['lines'])*AT).astype(int)
 a=im.crop((x,y,x+w,y+h)).getchannel('A')
 xx,yy=np.meshgrid(np.linspace(-40,40,w,dtype='f'),np.linspace(60,-60,h,dtype='f'))
 r=np.random.default_rng(2003)
 light=(.952+.086*np.sign(np.cos(yy*.597))+.021*np.sin(xx*.46+1)+r.normal(0,.061,(h,w))).astype('f')
 val=light[:,:,None]*np.array([67,141,47],dtype='f')
 val[(abs(yy)>57.42)|(abs(xx)>37.77)]*=np.array([.61,.66,1.29])
 land=Image.fromarray(np.clip(val,0,255).astype('u1')).convert('RGBA')
 land.paste((247,251,240,255),(0,0,w,h),a)
 im.paste(land,(x,y))
 stream=io.BytesIO();im.save(stream,format='PNG',compress_level=4)
 G['images'].append(dict(name='Etihad | pitch and lettering atlas',mimeType='image/png',bufferView=block(stream.getvalue())))
work=ROOT/'cast2'/'work'
def source(k):
 return [np.load(work/f'{k}.{e}.npy') for e in ('v','i')]
def get(k):
 if k not in ('steel','bronzes'):return local(k)
 a,f=source(k)
 ty=a[:,11].astype('i')
 for m in np.unique(ty):
  b=ty==m;q=a[b];val=q[:,6:7];wear=q[:,7:8]
  if m==16:
   bronze=np.clip(.14+wear*.33,.0,.76)
   c=V(.363,.271,.213)+bronze*V(.362,.298,.177)
   noise=np.sin(q[:,0:1]*178.+q[:,1:2]*233.)*np.sin(q[:,2:3]*134.-q[:,0:1]*146.)
   a[b,6:9]=np.clip((c+noise*.035)*val,0,1)
  elif m==17:
   a[b,6:9]=np.clip((.175+.474*val)*V(.858,.927,1.),0,1)
  elif m==32:
   a[b,6:9]=np.clip(val*V(.777,.836,.918),.13,.974)
   a[b,11]=17
  elif m==35:
   a[b,6:9]=np.clip((.173+.631*val)*V(.898,.96,1.),0,1)
   a[b,11]=17
  elif m==36:
   a[b,6:9]=V(.183,.201,.223);a[b,11]=8
  elif m in (33,34,37):
   a[b,11]={33:1,34:5,37:16}[m]
 return a,f
def local(k):return [np.load(D/(k+e+'.npy')) for e in ['.v','.i']]
def expand(k):
 g,pr=k.split('__');a,f=get(pr);u=np.load(D/(k+'.npy'))
 v=np.broadcast_to(a,(len(u),*a.shape)).copy()
 indices=np.array(f[None,:,:]+np.arange(len(u),dtype='u4')[:,None,None]*len(a),dtype='u4')
 v[:,:,:3]*=u[:,None,5:8];v[:,:,3:6]/=u[:,None,5:8];v[:,:,6:9]*=u[:,None,8:11]
 for i in [0,3]:
  x,y=v[:,:,i].copy(),v[:,:,i+1].copy()
  v[:,:,i]=x*u[:,3:4]-y*u[:,4:5];v[:,:,i+1]=x*u[:,4:5]+y*u[:,3:4]
 v[:,:,:3]+=u[:,None,:3]
 return v.reshape(-1,13),indices.reshape(-1,3)
toGL=np.array([[1.,0,0],[0,0,1.],[0,-1.,0]],'f')
offset={'locker':(-67,12,-8),'press':(-69,-22,-8),'museum':(0,141,-8)}
def mapped(a):return np.ascontiguousarray(a[:,[0,2,1]]*[1.,1.,-1.],dtype='f')
def entry(k,name,parent):
 a,f=expand(k) if '__' in k else get(k)
 # Compact campus and support small default framing. Film-only city horizon is omitted.
 mask=np.ones(len(f),dtype=bool)
 # Opening through the retaining wall beneath the west concourse for the tunnel and its two lounges
 if k=='campus':
  ctr=a[f,:3].mean(1)
  mask &= ~((a[f[:,0],11]==CAST)&(ctr[:,0]>-61)&(ctr[:,0]<-48)&(abs(ctr[:,1])<13.65))

 p=a[f,:3]
 v=np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0])
 mask&=(np.einsum('ij,ij->i',v,v)>1.e-21)
 f=f[mask]
 j=a[f[:,0],11].astype(int)
 mm=np.zeros(len(j),int)
 for key,ids in [(1,[1,4]),(2,[3,20]),(3,[19]),(4,[7,8,9,24]),(5,[10]),(6,[2,29]),(7,[17]),(8,[16]),(9,[25,26]),(10,[14,23,30])]:
  mm[np.isin(j,ids)]=key
 if k=='tunnel':
  c=a[f,:3].mean(1)
  mm[(j==3)&(c[:,1]>1.84)&(c[:,1]<1.951)&(c[:,0]<-48.97)]=11
 prim=[]
 for mat in np.unique(mm):
  si=f[mm==mat].ravel();used,idx=np.unique(si,return_inverse=True)
  y=a[used];pos=mapped(y[:,:3]);norm=mapped(y[:,3:6])
  norm[np.linalg.norm(norm,axis=1)<1.e-6]=[0,1,0]
  norm=unit(norm).astype('f')
  col=np.ones((len(y),4),dtype='u1')*255
  c=y[:,6:9];cl=np.where(c<=.04045,c/12.92,((np.maximum(.0,c)+.055)/1.055)**2.4)*y[:,12:13]
  col[:,:3]=np.rint(255*np.clip(cl,0,1)).astype('u1')
  attrib=dict(POSITION=arr(pos,'VEC3',5126,extent=True),NORMAL=arr(norm,'VEC3',5126),COLOR_0=arr(col,'VEC4',5121,True))
  if mat in (4,5):attrib['TEXCOORD_0']=arr(y[:,9:11].astype('f'),'VEC2',5126)
  short=len(y)<65534
  prim.append(dict(attributes=attrib,material=int(mat),indices=arr(idx.astype('u2' if short else 'u4'),'SCALAR',5123 if short else 5125)))
 m=len(G['meshes']);G['meshes'].append(dict(name=name,primitives=prim))
 kw={}
 if k in offset:kw['translation']=(toGL@np.array(offset[k])).tolist()
 node(name,parent,mesh=m,**kw)
 print(k,len(f),'tri',len(data)//1048576,'MiB',flush=True)
def kitcam(i):
 v=turn(angle(i))
 return Cam(v@V(.015,3.02,1.809),v@V(0,4.77,1.83),64,0,'locker')
def camera(c,name,parent):
 id=len(G['cameras'])
 G['cameras'].append(dict(type='perspective',perspective=dict(aspectRatio=.5625,yfov=float(c.fov*pi/180),znear=.026,zfar=1800),name=name))
 pos=toGL@(c.eye+np.asarray(offset.get(c.zone,O)))
 rot=Rotation.from_matrix(toGL@view(np.array(c.eye),np.array(c.target),c.roll)[:3,:3].T).as_quat()
 node(name,parent,camera=id,translation=pos.tolist(),rotation=rot.tolist())
def save():
 materials();tex()
 main=node('01 | Etihad Stadium');interiors=node('02 | Interiors | independent sets at -8 m')
 cam=node('03 | Tour cameras');kits=node('04 | Locker cameras')
 for k,n in [('bowl','Terraces and concourses'),('bowl___chair','Seats | lower bowl | 20,565'),('bowl___far','Seats | upper tiers | 40,494'),('roof','Canopy and floodlights'),('field','Pitch, goal nets and corner flags'),('bench','Technical area'),('bench___race','Dugout seats'),('shell','Stadium facade and cable masts'),('shell___helix','Helical ramps'),('campus','Approaches and Medlock Square'),('campus___tree','Plaza trees'),('steel','East | steel sculpture studies'),('bronzes','West | bronze group'),('bronzes___tree','West | trees'),('ball','Centre spot ball'),('fibres','Grass blades | centre spot and corner flag'),('club','The Tunnel Club'),('tunnel','Players tunnel'),('locker','Home dressing room | 18 shirts'),('press','Press conference room'),('museum','Museum | the Treble and 93:20')]:
  entry(k,n,interiors if k in offset else main)
 for i,s in enumerate(route):camera(moving(i,.5 if i!=23 else .23),f'{i+1:02d} | {s.en}',cam)
 for i,(n,printname,cn,en) in enumerate(KITS):camera(kitcam(i),str(n)+' | '+en,kits)
 more=node('05 | Detail cameras')
 for j,s in enumerate(EXTRA):camera(s.cam,f'{j+1:02} | {s.en}',more)
 G['buffers'][0]['byteLength']=len(data)
 js=json.dumps(G,separators=(',',':'),ensure_ascii=False).encode('utf8');js+=b' '*(-len(js)%4)
 path=OUT/(NAME+'.glb')
 with path.open('wb') as w:
  w.write(struct.pack('<4sII',b'glTF',2,len(js)+len(data)+28))
  w.write(struct.pack('<I4s',len(js),b'JSON'));w.write(js)
  w.write(struct.pack('<I4s',len(data),b'BIN\0'));w.write(data)
 print('GLB',path.stat().st_size,len(G['meshes']),len(G['cameras']))
if __name__=='__main__':
 if not (work/'steel.v.npy').exists():
  raise SystemExit('Get etihad-foundry.zip from Releases and extract it into studio/etihad first.')
 save()

