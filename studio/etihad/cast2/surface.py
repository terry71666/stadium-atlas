from plaster import *
from scipy.interpolate import CubicSpline
from dataclasses import dataclass
@dataclass
class Piece:
 p:object
 f:object
 n:object
 label:str
 shade:object
 grain:object
def triples(f):
 return np.r_[f[:,(0,1,2)],f[:,(2,3,0)]] if f.shape[1]==4 else f
def patch(a,b):
 ids=np.arange(a*b).reshape(a,b)
 return np.stack([ids[:-1,:-1],ids[:-1,1:],ids[1:,1:],ids[1:,:-1]],-1).reshape(-1,4)
def compact(p,f):
 used=np.zeros(len(p),'i');used[f]=1; ids=np.cumsum(used,dtype='i')-1
 return p[used>0],ids[f],used.astype(bool)
def components(p,f,axis,trimmed,close=False):
 return p
def subdivision(p,f,iterations):
 """Smooth manifold quads with held boundaries, retain extra coordinates."""
 p,f,_=compact(p,f)
 for _ in range(iterations):
  n=len(p);m=len(f)
  s=f.ravel();t=np.roll(f,-1,axis=1).ravel()
  ec,back,d=np.unique(np.minimum(s,t).astype('i8')*n+np.maximum(s,t),return_counts=True,return_inverse=True)
  a,b=ec//n,ec%n;L=len(a)
  centers=p[f].mean(1);mid=.5*(p[a]+p[b])
  E=sparse.csr_matrix((np.ones(len(back)),(back,np.repeat(np.arange(m),4))),shape=(L,m))
  edge=mid.copy()
  edge[d==2]=.5*mid[d==2]+.25*(E@centers)[d==2]
  fv=sparse.csr_matrix((np.ones(len(s)),(s,np.repeat(np.arange(m),4))),shape=(n,m))
  ev=sparse.csr_matrix((np.ones(2*L),(np.r_[a,b],np.tile(np.arange(L),2))),shape=(n,L))
  cnt=ev.dot(np.ones((L,1)))
  old=p+((fv@centers+2*(ev@mid))/np.maximum(cnt,1.)-3*p)/np.maximum(cnt,1.)
  old[(ev@(d==1).astype('f'))>0]=p[(ev@(d==1).astype('f'))>0]
  p=np.vstack((old,edge,centers))
  e=back.reshape(m,4)+n
  f=np.stack([f,e,np.broadcast_to((n+L+np.arange(m))[:,None],(m,4)),np.roll(e,1,axis=1)],2).reshape(-1,4).astype('i')
 return p,f
def clipmesh(p,f,v):
 """Isoline fitted border for the cut edge of a garment."""
 # columns position, normal, drape direction, signed seam distance, and albedo
 good=(v>=0)[f]
 counts=np.sum(good,1);full=f[counts==3]
 pieces=[p];cuts=[full];ends=[];n=len(p)
 for k in [1,2]:
  m=counts==k
  if not np.any(m):continue
  r=f[m];u=good[m];id0=np.argmax(u if k==1 else ~u,1)
  a,b,c=r[np.arange(len(r))[:,None],(id0[:,None]+np.arange(3))%3].T
  def cut(s,t):
   w=(v[s]/(v[s]-v[t]))[:,None]
   return p[s]*(1.-w)+p[t]*w
  q1=cut(a,b);q2=cut(a,c)
  pieces.extend([q1,q2]);i=np.arange(len(r))+n;j=i+len(r);n+=2*len(r)
  if k==1:cuts.append(np.c_[a,i,j])
  else:cuts.extend([np.c_[i,b,c],np.c_[i,c,j]])
  ends.append(np.c_[i,j] if k==1 else np.c_[j,i])
 return np.vstack(pieces),np.vstack(cuts),np.vstack(ends) if ends else np.zeros((0,2),int)
def tubes(path,r,sides=8):
 path=np.asarray(path)
 forward=unit(np.gradient(path,axis=0))
 adj=unit(np.cross(forward[0],Z if abs(forward[0,2])<.94 else Y))
 uc=[adj]
 for f in forward[1:]:
  adj=unit(adj-np.dot(adj,f)*f);uc.append(adj)
 uc=np.asarray(uc);vc=np.cross(forward,uc)
 a=np.linspace(0,2*pi,sides+1)
 no=uc[:,None,:]*np.cos(a)[None,:,None]+vc[:,None,:]*np.sin(a)[None,:,None]
 x=path[:,None]+no*np.broadcast_to(r,(len(path),))[:,None,None]
 return x.reshape(-1,3),patch(*x.shape[:2]),no.reshape(-1,3)
def add_item(buf,p,f,label,shade=1,normals=None,grain=Z):
 if not len(f):return
 f=triples(f);n=norm(p,f) if normals is None else normals
 shade=np.broadcast_to(shade,(len(p),))
 grain=np.broadcast_to(grain,(len(p),3))
 U=np.zeros(len(p),bool);U[f]=True
 ids=np.cumsum(U,dtype='i')-1
 buf.append(Piece(p[U],ids[f],unit(n[U]),label,shade[U],grain[U]))
def tube(buf,ps,r,label='cord',c=.93,sides=7):
 p,f,n=tubes(ps,r,sides)
 add_item(buf,p,f,label,c,n)
def solid(buf,o,axes,rad,label='trim',shade=1.,u=14,v=9):
 a,b=np.meshgrid(np.linspace(0,2*pi,u+1),np.linspace(-pi/2,pi/2,v+1))
 n=np.stack([np.cos(a)*np.cos(b),np.sin(a)*np.cos(b),np.sin(b)],2)
 p=(n*rad)@axes.T+o
 add_item(buf,p.reshape(-1,3),patch(v+1,u+1),label,shade,unit(n/rad).reshape(-1,3)@axes.T)
def ankle_cup(b,q,buf,side):
 """Boot including an outsole, studs, a reinforced toe and crossed laces."""
 L=b.height/1.80;M=q.m['foot'+side];O0=q.h['foot'+side]
 s=1. if side=='.L' else -1.
 # stations along the forefoot, medial bias, width, upper and sole
 knots=np.array([[-.209,-.008,.001,-.047,-.048],[-.205,-.007,.021,-.036,-.06],[-.189,-.004,.043,-.024,-.066],
 [-.159,.000,.054,-.018,-.069],[-.127,.001,.055,-.011,-.07],[-.094,.005,.048,.006,-.069],[-.07,.006,.043,.022,-.066],[-.045,.004,.042,.036,-.068],[-.01,.002,.04,.038,-.071],[.024,.0,.039,.032,-.071],[.047,.001,.035,.033,-.071],[.063,.0,.025,.026,-.063],[.071,.0,.006,.009,-.055]])
 fn=CubicSpline(knots[:,0],knots[:,1:])
 loc=lambda p:(p*L)@M.T+O0
 def surface(a,t):
  co,si=np.cos(a),np.sin(a)
  shift,w,h,low=np.moveaxis(fn(t),-1,0)
  x=shift*s+w*np.sign(co)*abs(co)**.756
  z=(low+h)*.5+(h-low)*.5*np.sign(si)*abs(si)**.781
  z+=.0009*np.sin(141*t+2*a)*step(-.06,-.12,t)
  return np.stack([x,t,z],-1)
 ang,t=np.meshgrid(np.linspace(0,T,32),np.linspace(-.209,.071,48))
 v=surface(ang,t);p=loc(v.reshape(-1,3))
 add_item(buf,p,patch(*v.shape[:2])[:,::-1],'boot',.91,grain=v.reshape(-1,3))
 # ridged outsole
 for a in [3.50,5.91]:
  t=np.linspace(-.203,.063,30)
  tube(buf,loc(surface(t*0+a,t)),.0032,'boot-seam',1.16)
 for yy,ww in [(-.162,.033),(-.118,.037),(-.079,.026),(-.01,.023),(.032,.023)]:
  for sg in [-1,1]:
   o=loc(V(ww*sg,yy,float(fn(yy)[3])-.004))
   solid(buf,o,M,V(.009,.010,.009)*L,'stud',.81,u=8,v=5)
 for upper in range(6):
  y=-.128+upper*.01455
  for sg in [1,-1]:
   t=np.linspace(0,1,8);u=y+sg*.0095*(t-.5)
   p=surface(pi/2+(t-.5)*.84,u);p[:,2]+=.0025
   tube(buf,loc(p),.00184*L,'lacings',1.13,5)
 for a in [1.02,2.10]:
  t=np.linspace(-.134,-.039,20)
  tube(buf,loc(surface(t*0+a,t)),.0018,'boot-seam',1.07)
 for y in [-.174,-.168]:
  a=np.linspace(.26,pi-.26,20)
  tube(buf,loc(surface(a,y+.005*np.sin(a))),.00144,'boot-seam',.91)
 # boot opening
 ring=np.linspace(0,T,39)
 p=np.stack([.0412*np.cos(ring),-.003+.0494*np.sin(ring),.027+.005*np.cos(2*ring)],1)
 tube(buf,loc(p),.0034,'boot-seam',.86)
def coverage(b,rest):
 x,y,z=rest.T/(b.height/1.8)
 dx=abs(x)
 # Distances measured along the upper arm and forearm
 mid=np.stack([dx,y,z],1);top=b.head['upperarm01.L']/(b.height/1.8);el=b.head['lowerarm01.L']/(b.height/1.8);wr=b.head['wrist.L']/(b.height/1.8)
 a=mid-top;u=unit(el-top);v=unit(wr-el)
 l=(a*u).sum(1);w=((mid-el)*v).sum(1)+np.linalg.norm(el-top)
 arm=((dx>.224)&(z>.935))|((dx>.193)&(z>1.219))
 aa=np.where(l>np.linalg.norm(el-top),w,l)
 sl=[.20,.209,.122,.512,.516,.51][b.j]
 cuff=np.where(arm,sl-aa,1.)
 collar=1.539-(np.maximum(0,-y-.093)*.638)-z
 tshirt_end=.937+.009*np.cos(24*x+y*5) if b.j<=2 else 1.045+.011*np.sin(24*x+y*8)
 shirt=np.minimum(np.minimum(cuff,collar),np.where(arm,1.,z-tshirt_end))
 # Trunks and socks
 hem=[.626,.648,.636,.766,.767,.777][b.j]+.005*np.sin(25*abs(x)+y*14)
 shorts=np.minimum(z-hem,1.072+.005*np.cos(23*x)-z)
 shorts=np.where(arm,-.3,shorts)
 shin=np.minimum(z-.084,.474-z)
 return x,y,z,dx,l,aa,arm,cuff,collar,tshirt_end,shirt,hem,shorts,shin
def body_parts(b,q,buf):
 base=b.f['body']
 # Keep the silhouette under fittings only near seams
 p,quads=subdivision(np.c_[b.v,q.v],base,1)
 rest=p[:,:3];pos=p[:,3:]
 names=coverage(b,rest)
 x,y,z,dx,l,aa,arm,cuff,collar,ts_end,shirt,hem,shorts,shin=names
 h=b.height/1.8
 f=triples(quads);expose=(((shorts<.062)&(shin<.026)&(z>.091))|arm) & ((shirt<.032)|(b.j==0))
 n=norm(pos,f)
 if b.j==0:
  # Relief planes on the anterior torso that catch the raking light.
  front=step(-.084,-.178,y)*step(.172,.113,dx)
  chest=.0082*g((z-1.36-.14*dx)/.069)*g((dx-.09)/.058)
  chest-=.0025*g((z-1.295-.14*dx)/.018)
  for h0 in [1.255,1.185,1.114]:
   chest+=.0049*g((z-h0+.143*dx)/.032)*g((dx-.037)/.033)
  chest-=.0035*g(dx/.012)*step(1.468,1.361,z)*step(1.044,1.128,z)
  pos=pos+n*(chest*front)[:,None]
  n=norm(pos,f)
 f=f[expose[f].any(1)]
 facet=z[f].mean(1)
 x0=x[f].mean(1);a0=aa[f].mean(1)
 ar=(np.mean(arm[f],1)>.5)&(a0>.059)
 hand=ar&(a0>.542);L=ar&(x0>0)&~hand;R1=ar&(x0<0)&~hand;torso=(facet<=1.529)&~ar&(facet>.871)
 # Static cast face and hands use a finer weld spacing
 for key,mask in [('head',facet>1.529),('torso',torso),('leg',(facet<=.871)&~ar),('sleeve.L',L),('sleeve.R',R1),('palm',hand)]:
  ins=mask
  add_item(buf,pos,f[ins],key,1,n,rest/h)
 for k in ('helper-upper-teeth','helper-lower-teeth','helper-tongue','helper-l-eye','helper-r-eye'):
  if ('teeth' in k or 'tongue' in k) and b.j not in [0,5]:continue
  p,f=subdivision(q.v,b.f[k],2 if 'eye' in k else 0)
  if 'eye' in k:
   # Iris and deeper cast pupil recessed into the same metal
   v=(p-p.mean(0))@q.m['head']/h;d=np.hypot(v[:,0]-.0007,v[:,2]-.0004)
   face=step(-.004,-.012,v[:,1])
   dep=(.00104*g((d-.00555)/.00082)+.0026*step(.0032,.0013,d))*face
   p+=dep[:,None]*q.m['head'][:,1]
   val=.856-.51*face*step(.0063,.0046,d)-.28*face*step(.0039,.0018,d)
   add_item(buf,p,f,'eye',val)
  elif b.j==0 and k=='helper-upper-teeth':
   p=p-(q.m['head']@V(.0,-.00072,.00675))*h
   add_item(buf,p,f,'ridge',.91)
  else:add_item(buf,p,f,'bite',.43 if 'tongue' not in k else .115)
 if b.j==0:
  solid(buf,q.h['head']+q.m['head']@(h*V(0,-.079,-.044)),q.m['head'],h*V(.024,.013,.026),'bite',.075,22,14)
 for side in ['.R','.L']:
  ankle_cup(b,q,buf,side)


def tailor(b,q,buf,it=3):
 a,faces=subdivision(np.c_[b.v,q.v],b.f['helper-tights'],it)
 rest,p=a[:,:3],a[:,3:]
 v=coverage(b,rest)
 x,y,z,dx,l,aa,arm,cuff,collar,ts_end,shirt,hem,shorts,shin=v
 norm0=norm(p,faces);f=triples(faces)
 angle=np.arctan2(x,-y-.075);side=np.sign(x)
 kk=b.j
 def apply(label,coords,gate,shade,trim,depth=.009):
  nn=norm(coords,f);n=nn.copy()
  rev=np.sum(nn*norm0,axis=1)<-.20
  n[rev]=norm0[rev]
  edge=(1-step(.0032,.0108,gate))
  val=np.broadcast_to(shade,(len(p),))
  B,T,edges=clipmesh(np.c_[coords,n,val,rest/(b.height/1.8)],f,gate)
  B[:,3:6]=unit(B[:,3:6])
  add_item(buf,B[:,:3],T,label,B[:,6],B[:,3:6],B[:,7:10])
  if len(edges):
   s=B[edges,:3];q0=B[edges,3:6]
   walk=s-q0*depth
   if label=='jersey':
    headcut=(B[edges,9]>1.482)&(abs(B[edges,7])<.171)
    walk[headcut]=s[headcut]-q0[headcut]*.042-.018*Z
    qneck=q.h['neck01']
    walk[headcut]=.55*s[headcut]+.45*qneck-.007*Z
   lip=np.stack([s[:,0],s[:,1],walk[:,1],walk[:,0]],1).reshape(-1,3)
   add_item(buf,lip,np.arange(len(lip)).reshape(-1,4),'hem',trim)
 # crease field: gravity and a draped bias from hip to hip
 d=z-hem
 phi=np.arctan2(dx-.117,-y-.081)
 fold=np.sin(9*phi+6.2*z+2*np.sin(3*phi))*.37+np.cos(16*phi+11*z)*.29+.24*np.cos(4*phi+23*z)
 sag=.0045*g((z-.90)/.091)*np.sin(61*(z-.69*dx)+.49*np.sin(48*x))
 relief=.010+.017*step(.285,.012,d)+.0082*fold*step(.293,.044,d)+sag
 if kk>=3:relief*=.69
 if kk in [1,2]:relief*=1.-.78*step(.893,.934,z)
 relief+=.0032*g((d-.006)/.006)+.0027*g((d-.021)/.004)
 relief+=.0018*np.sin(x*228+y*100)*g((z-1.041)/.034)
 relief+=(.008 if kk==0 else .0018)*g((z-1.051)/.016)
 # slight outward flare, creases along the outside seams
 seam=g((phi-1.52)/.075)
 relief+=seam*.006*step(.978,.938,z)
 relief*=1.-.53*step(.066,.011,dx)*step(.96,.79,z)
 hh=p+norm0*relief[:,None]
 apply('shorts',hh,shorts,1-.087*g((d-.017)/.003)-.058*seam,.72,.038)
 if kk!=0:
  # Shirt hanging away from the body, gathered at a tucked waist
  front=step(.013,-.163,y)
  lo=z-ts_end
  vv=(z-1.075)+side*.49*x+(.43 if kk!=4 else -.11)*x+.02*np.sin(x*24+kk)
  diagonal=.52*np.sin(61*vv+.66*np.sin(angle*5))+.244*np.sin(119*vv+.63*np.sin(z*21))-.36*np.sin(45*vv)
  drape=.018+.006*np.cos(13*angle+12*z+np.sin(5*angle))+.0031*np.cos(20*angle+22*z)
  under=step(.44,.038,lo)
  sag=drape*under*.78+.0089+.0086*diagonal*g((z-1.115)/.14)
  sag+=.0047*g((z-1.072)/.041)*np.cos(42*x-26*y)
  bias=(1.-step(.14,.39,lo))*.0041*np.sin(54*(z+.39*x+.055*np.sin(12*y))+kk)
  sag+=bias
  sag+=.0022*np.sin(81*(z-.42*dx)+kk)*g((z-1.33)/.144)*step(.01,.16,dx)
  # Sleeve bias and raised captain band
  sleeve=.008+.0021*np.sin((aa-.194)*112+y*38+np.cos(z*23))+.0015*np.sin(63*x-36*z+y*11)
  if kk>=3:sleeve+=.002+.0037*np.sin(111*(aa+.27*y+.159*z))*g((aa-.33)/.131)+.0017*np.cos(137*aa-23*y)
  sleeve+=.0056*step(.059,.011,cuff)
  band=0.
  sleeve+=.004*band
  drape=sag*(1.-step(.179,.235,dx))+sleeve*step(.179,.235,dx)
  drape+=.006*g((lo-.006)/.005)+.006*g((cuff-.006)/.005)
  drape+=.0036*g((collar-.008)/.009)
  drape=np.maximum(.005,drape)
  sh=1.-.18*band-.131*g((collar-.023)/.004)-.101*g((cuff-.018)/.003)
  if kk>=3:
   sh-=.146*g((cuff-.041)/.005)
   drape-=.0047*step(.057,.024,cuff)
   drape+=.00298*g((cuff-.048)/.013)
   drape+=.00271*g((collar-.019)/.005)
   drape-=.00233*g((collar-.028)/.004)
   drape+=.00286*g((lo-.016)/.011)
   sh-=.146*g((collar-.029)/.005)
  if kk in [1,2]:drape+=.0043*g((lo-.027)/.034)
  apply('jersey',p+norm0*drape[:,None],shirt,sh,.659,.021)
  if kk==2:
   bandgate=np.where((x<0)&arm,np.minimum(aa-.148,.189-aa),-1.)
   bandrel=.0108+.0017*g((bandgate-.002)/.0025)+.0014*g((bandgate-.038)/.0024)
   apply('captain',p+norm0*bandrel[:,None],bandgate,.93,.81,.012)
 # ribbed high sock and folded tops
 phase=z+.0039*np.sin(phi*3.3)+.003*np.cos(17*x)
 rib=.0042+.00126*np.sin(161*phase)*step(.32,.173,z)+.0006*np.sin(38*phi)
 rib+=.0021*g((z-.168)/.032)*np.cos(137*(z+x*.53+y*.366))
 rib+=.0036*step(.393,.398,z)+.004*g((z-.469)/.0039)
 val=1.-.106*step(.39,.395,z)*(1-step(.403,.409,z))-.114*step(.431,.436,z)*(1-step(.454,.46,z))
 apply('socks',p+norm0*rib[:,None],shin,val,.81,.011)
def hair(b,q,buf):
 if b.j==2:return
 j=b.j
 # Uneven edge, added curls and locks in the casting
 H=q.h['head'];M=q.m['head'];s=b.height/1.8
 def at(phi,h):
  # phi zero corresponds to front, h measures from hairline toward crown
  short=j==0
  rim=.31+.39*np.cos(phi)+.051*np.cos(3*phi)
  if j==1:rim-=.244+.076*np.cos(phi+.16)+.049*np.sin(3*phi)
  if j==3:rim-=.286+.06*np.cos(phi-.5)+.06*np.sin(3*phi+.52)
  if j==4:rim-=.222+.045*np.cos(phi)+.068*np.sin(5*phi)
  if j==5:rim-=.102+.026*np.sin(7*phi)
  rim+=.057*np.sin(14*phi+j)+.047*np.sin(21*phi)
  if short:rim+=.04
  hh=rim*(1.-h)+h*pi*.5
  w=[.04,-.692,0,.52,-.16,.47][j]
  phi=phi+w*np.sin(h*2.71)
  strands=.0025*np.sin(36*phi+np.sin(4*phi+30*h))+.00236*np.sin(19*phi-np.sin(h*6+phi*5))
  taper=[.005,.013,0,.012,.008,.006][j]+strands*np.sin(h*pi*.97)
  x,y,z=np.sin(phi)*np.cos(hh),-np.cos(phi)*np.cos(hh),np.sin(hh)
  vec=unit(np.stack([x,y,z],-1))
  pt=np.stack([x*.083,-.009+y*.112,.040+z*.122],-1)+vec*taper[...,None]
  pt[...,1]-=.005*step(.04,.10,pt[...,2])
  return H+s*pt@M.T,vec@M.T
 a,t=np.meshgrid(np.linspace(-pi,pi,121),np.linspace(0,.999,24))
 # cubic interpolation of a meridian through the coiffure
 pos,n=at(a,t)
 f=patch(*a.shape[:2])
 if np.sum(norm(pos.reshape(-1,3),f)[0]*n[0,0])<0:f=f[:,::-1]
 add_item(buf,pos.reshape(-1,3),f,'hair',.812,n.reshape(-1,3))
 rng=np.random.default_rng(451+j)
 for k in range([93,112,0,103,166,117][j]):
  a0=k*2*pi/[93,112,1,103,166,117][j]
  t=np.linspace(0,1,12)
  h=t*rng.uniform(.23,.96)+rng.uniform(-.048,.161)
  if j==4:h*=.64;h+=rng.uniform(-.05,.31)
  h=np.clip(h,-.12,.99)
  phi=a0+.134*np.sin(t*4.12+a0)+.041*np.sin(t*9.5+a0)
  if j==4:phi+=.18*np.cos(t*5+a0)
  p,n=at(phi,h)
  rad=[.0037,.0076,.0,.0073,.0094,.0048][j]*rng.uniform(.68,1.31)
  p+=n*(rad*(np.sin(t*pi)**.9-.57))[:,None]
  tube(buf,p,(.07+.93*np.sin(t*pi)**.66)*rad,'hair',rng.uniform(.704,.89),9)


def extras(b,q,buf):
 j=b.j
 boots=np.vstack([k.p for k in buf if k.label in ['boot','stud']])
 bottom=boots[:,2].min()
 for k in buf:k.p[:,2]-=bottom
 if j==1:
  o=q.h['foot.L']-bottom*Z+q.m['foot.L']@V(.008,-.143,-.075)
  print('contact',o.round(3),flush=True)
  r=np.clip(o[2]/2+.001,.106,.118)
  pos=o.copy();pos[2]=r
  # Seat the studs against the surface, including the short steel tiles
  bx=boots-bottom*Z
  h=np.linalg.norm(bx-pos,axis=1).min()
  r+=.48*(h-r)+.0041;pos[2]=r
  solid(buf,pos,np.eye(3),V(1,1,1)*r,'ball',.967,60,34)
 if j==0:
  # loose strip of folded jersey held in the raised fist
  w=q.h['finger3-1.R']-bottom*Z
  w=.5*(w+q.end['finger3-2.R']-bottom*Z)
  t,r=np.meshgrid(np.linspace(-1,1,13),np.linspace(0,1,26))
  p=w+np.stack([r*.109+.029*np.sin(4*r)*t,.029*t+.048*r-.023*np.sin(2*r*pi),.016-.208*r+.021*t*np.sin(5*r)],-1)
  p+=np.sin(8*t+10*r)[:,:,None]*.013*unit(np.array([.866,.1,-.21]))
  p+=np.sin(10*t+7*r)[:,:,None]*.008*unit(np.array([.04,.61,-.16]))
  add_item(buf,p.reshape(-1,3),patch(*t.shape),'scarf',.9)
  for s0 in [-1,1]:
   back=p+np.stack([(.008*np.cos(4*t)+.006*r)*s0,np.sin(4*t+7*r)*.014,.012*np.sin(5*t)*r],-1)
   add_item(buf,back.reshape(-1,3),patch(*t.shape),'scarf',.88)
   tube(buf,back[-1],.0034)
  tube(buf,p[:,0,:],.003)
  tube(buf,p[:,-1,:],.003)
 if j in [3,4,5]:
  # Preserve the visible mass at the outer edge of a vintage jersey
  pass
def form(j,it=3):
 b=Body(j);q=Pose(b);buf=[]
 body_parts(b,q,buf);tailor(b,q,buf,it);hair(b,q,buf);extras(b,q,buf)
 return buf
def combinebuf(buf):
 p=[];n=[];f=[];shade=[];ty=[];tan=[];offset=0;keys=[]
 for v in buf:
  p.append(v.p);n.append(v.n);f.append(v.f+offset);offset+=len(v.p);shade.append(v.shade);tan.append(v.grain)
  if v.label not in keys:keys.append(v.label)
  ty.append(np.full(len(v.p),keys.index(v.label),'u1'))
 return dict(p=np.vstack(p).astype('f'),f=np.vstack(f).astype('i'),n=np.vstack(n).astype('f'),a=np.concatenate(shade).astype('f'),labels=np.array(keys),typ=np.concatenate(ty),grain=np.vstack(tan).astype('f'))
def raw(j):return dict(np.load(work/f'raw{j}.npz',allow_pickle=False))
def make(j,it=3):
 t0=time.time();p=combinebuf(form(j,it))
 np.savez(work/f'raw{j}.npz',**p)
 print(j,len(p['p']),len(p['f']),p['p'].min(0).round(3),p['p'].max(0).round(3),round(time.time()-t0,2),flush=True)
if __name__=='__main__':
 ids=[int(i) for i in sys.argv[1].split(',')] if len(sys.argv)>1 else range(6)
 for i in ids:make(i,3 if len(sys.argv)<3 else int(sys.argv[2]))

