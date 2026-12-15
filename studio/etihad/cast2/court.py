"""Independent assembly for the sculpture proofs. No writes to the stadium geometry."""
from foundry import *
from monuments import PLACES,GROUND
import craft
# Local X points to the right as seen from the front, Z is up
NAMES=['SERGIO AGÜERO','DAVID SILVA','VINCENT KOMPANY','COLIN BELL     FRANCIS LEE     MIKE SUMMERBEE']
DIMS=[(2.37,2.36,1.327),(2.65,2.85,1.355),(2.51,2.68,1.345),(4.376,2.957,2.047)]
EAST=[(0,2.22,-.091,.074,0),(1,2.263,.046,.205,0),(2,2.126,.0,.152,0)]
WEST=[(3,1.969,-1.204,.453,-3),(4,2.069,.0,-.448,0),(5,1.919,1.232,.469,4)]
def bg_origin(j):
 x,y,t=PLACES[j];return V(x,y,GROUND+.028),turn(t+pi*.5)
def height(j):return DIMS[j][2]+(.116 if j<3 else .195)
def lane(j):
 return [EAST[j]] if j<3 else WEST
def podium(x,y,z,w,d,h,r,c,m,oc=1.,cut=.001,rng=7):
 # rounded plan, chamfer cap
 c0=np.array([[1.,1.],[-1,1],[-1,-1],[1,-1]])
 a=(np.arange(4)[:,None]+np.linspace(.0,1.,rng)[None])*.5*pi
 uv=np.c_[np.cos(a.ravel()),np.sin(a.ravel())]
 side=np.repeat(c0,rng,axis=0)
 base=side*V(w*.5-r,d*.5-r)
 arrays=[];nn=[];val=[]
 for zz,xx,ang,v in [(0,cut,-.46,.69),(cut,0.,0.,.97),(h-cut,0.,0.,1.),(h,.78*cut,.808,1.08),(h,.97*cut,pi*.5,1.075)]:
  arrays.append(np.c_[base+uv*(r-xx),np.full(len(uv),zz)]+V(x,y,z))
  nn.append(np.c_[uv*cos(ang),np.full(len(uv),sin(ang))])
  val.extend([v*oc]*len(uv))
 W=len(uv);A=np.concatenate(arrays);n=np.concatenate(nn)
 ids=np.arange(W*5).reshape(5,W);f=patch(5,W+1);f=ids[:,np.r_[np.arange(W),0]].ravel()[f]
 cap=ids[-1];t=np.c_[np.full(W-2,cap[0]),cap[1:-1],cap[2:]]
 bottom=ids[0][::-1];b=np.c_[np.full(W-2,bottom[0]),bottom[1:-1],bottom[2:]]
 mesh(A,np.vstack([triples(f),t,b]),c,m,n,oc=val)
def load_atlas():
 atlas.can=Image.open(D/'atlas.png').convert('RGBA')
 atlas.rect=json.loads((D/'atlas.json').read_text())
 atlas.sky[:]=round(max(y+h for x,y,w,h in atlas.rect.values())*AT)+24
 print('atlas occupied',int(atlas.sky[0]))
def nameplate(j,w,h,d):
 s=NAMES[j]
 world_width=w*[.618,.533,.701,.859][j]
 width=[1384,1320,1450,2772][j]
 height=round(width*[.082,.102,.075,.0288][j])
 tag='monument'+str(j)
 atlas.put(tag,fit(s,width,height,'reg','white',None,4))
 face([0,-d*.5-.0124,h],X*world_width,Z*(world_width*height/width),'a7a5a1',36,tag)
def seat(j):
 """Ray-tested penumbra at the exact position of each mounting footprint."""
 from scipy.ndimage import gaussian_filter
 w,d,h=DIMS[j];steel=j<3
 if steel:w-=.529;d-=.474
 else:w-=.112;d-=.105
 v=[];tri=[];point=0
 for jj,s,x,y,az in lane(j):
  data=raw(jj)
  P=data['p']@R(Z,az).T*s+V(x,y,-.023)
  face=data['f']
  face=face[P[face,2].min(1)<.76]
  v.append(P);tri.append(face+point);point+=len(P)
 cols=int(w/.0082);rows=int(d/.0082)
 g=np.mgrid[-d*.5:d*.5:complex(0,rows),-w*.5:w*.5:complex(0,cols)]
 plane=np.c_[g[1].ravel(),g[0].ravel(),np.full(rows*cols,.0012)]
 mesh0=np.concatenate(v)
 n=np.tile(Z,(len(plane),1))
 lamp=cast_ao(mesh0,np.vstack(tri),n,176,sampler=plane)
 occ=np.clip(.63*lamp[:,0]+.316*lamp[:,1]+.054*lamp[:,2],0,1.)
 V0=occ.reshape(rows,cols)
 u=gaussian_filter(V0,.85)
 b=gaussian_filter(V0,6.)
 v=gaussian_filter(V0,23.)
 shade=np.clip((.025+.978*pow(u,1.91))*(.29+.71*b)*(.32+.687*v),.018,1.)
 p=plane+Z*(height(j)+.0016)
 mesh(p,triples(patch(rows,cols)),'a7b3bf' if steel else '584e43',33 if steel else 37,n,oc=shade.ravel()*1.031)
def plinth(j):
 w,d,h=DIMS[j];steel=j<3
 stone='b4b0a5' if not steel else 'a7a5a1'
 podium(0,0,.0,w-.155,d-.155,.137,.035,'656568',34,oc=.65,cut=.012)
 podium(0,0,.115,w-.108,d-.108,.046,.019,'292c30',34,.43,cut=.005)
 podium(0,0,.148,w,d,h-.148,.021,stone,34,cut=.010)
 nameplate(j,w,h*.666 if steel else h*.706,d)
 # A slim shadow gap and a milled saddle plate beneath the cast.
 if steel:
  podium(0,0,h,w-.418,d-.356,.013,.029,'424e53',33,.47,cut=.0037)
  podium(0,0,h+.011,w-.369,d-.31,.014,.029,'858e94',33,.86,cut=.004)
  podium(0,0,h+.025,w-.497,d-.442,.091,.014,'a7b3bf',33,.97,cut=.005)
  for side in [-1,1]:
   for i in [-1.,0.,1.]:
    for x,y in [(side*(w-.427)*.5,i*(d-.394)*.5),(i*(w-.562)*.5,side*(d-.375)*.5)]:
     cyl((x,y,h+.028),.019,.006,'565c61',METAL,16)
     cyl((x,y,h+.037),.0125,.016,'d8dfe4',33,6)
     cyl((x,y,h+.05),.008,.019,'79929e',33,10)
 else:
  podium(0,0,h,w-.097,d-.095,.026,.013,'141314',34,.78,cut=.005)
  podium(0,0,h+.023,w-.079,d-.072,.172,.016,'584e43',37,cut=.005)
 seat(j)
 # plaza pavers and light wells
 for side in [-1.,1.]:
  x=w*.431*side;y=-d*.5-.289
  cyl([x,y,.009],.106,.013,'45525b',METAL,28)
  cyl([x,y,.017],.082,.012,'667c89',METAL,28)
  cyl([x,y,.025],.064,.009,'83cdfd',LAMP,28)
  for n in range(5):cyl([x+.092*cos(2*pi*n/5),y+.092*sin(2*pi*n/5),.019],.005,.008,'c0c0ba',METAL,6)
 if j==3:
  for side in [-1.,1.]:
   podium(side*6.42,0,0,2.62,12.06,.551,.09,'656561',CAST,cut=.015)
   podium(side*6.42,0,.541,2.408,11.845,.101,.061,'3e5635',MAT,cut=.013)
 for sid in [-1,1]:
  for depth1 in (-4,1,5):
   cyl([sid*(4.2 if j==3 else 3.76),depth1,.309],.072,.618,'62605c',METAL,18)
   cyl([sid*(4.2 if j==3 else 3.76),depth1,.599],.073,.059,'b5e4ff',LAMP,18)
def artwork(j,s,dx,dy,az):
 a=figure(j);p,f,n,L,wear,shade,typ,labels=[a[k] for k in ['p','f','n','light','wear','a','typ','labels']]
 if j<3:
  # A darker ground can be seen between the individual welded plates.
  m=np.full(len(p),17,'f');sp=np.full(len(p),.216,'f')
  factors={'boot-seam':.81,'lacings':.79,'stud':.53,'ridge':.919,'eye':.422,'bite':.119,'hair':.64,'captain':.87,'hem':.52,'scarf':.951,'cord':.51,'palm':.431,'head':.625}
  for k,lab in enumerate(labels):
   if lab in factors:sp[typ==k]=factors[lab]
   if lab=='ridge':L[typ==k]=L[typ==k]*.485+.514
   if lab in ['ridge','captain','scarf','hair','cord','eye','boot-seam','lacings']:m[typ==k]=35
  al=np.c_[shade*sp,wear,np.full(len(p),.5)]
 else:
  m=np.full(len(p),16,'f')
  al=np.c_[shade,wear,np.zeros_like(wear)]
  for k,lab in enumerate(labels):
   if lab in ['eye','bite']:al[typ==k,2]=.83
   if lab in ['head','palm']:al[typ==k,2]=.4
   if lab=='hair':al[typ==k,2]=.23
 with at(V(dx,dy,-.023),R(Z,az)):
  mesh(p*s,f,al,m,n,L[:,1:],L[:,0])
  if j<3:
   a=dict(np.load(work/f'tabs{j}.npz'))
   mesh(a['p']*s,a['f'],a['c'],32,a['n'],a['uv'],a['ao'])
def build(which=(0,1,2,3)):
 load_atlas()
 for j in which:
  key='steel' if j<3 else 'bronzes'
  use(key);origin,rot=bg_origin(j)
  with at(origin,rot):
   plinth(j)
   with at(Z*height(j)):
    for t in lane(j):artwork(*t)
 for k in ('steel','bronzes'):
  if k in parts:
   v,f=combine(k)
   assert np.isfinite(v).all()
   print(k,v.shape,f.shape,flush=True)
   np.save(work/(k+'.v.npy'),v)
   np.save(work/(k+'.i.npy'),f)
 atlas.can.save(work/'atlas.png',compress_level=1)
if __name__=='__main__':build()
