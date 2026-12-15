from math import *
from PIL import Image,ImageDraw,ImageFont
import random, numpy as np,os,sys,time,functools
from array import array
os.chdir(os.path.dirname(os.path.abspath(__file__)))
random.seed(1892)
rng=np.random.default_rng(1892)
def font(px,name='impact'):
 from pathlib import Path
 for f in (Path(os.environ.get('WINDIR','C:/Windows'))/'Fonts'/(name+'.ttf'),Path('../Anton.ttf')):
  try:return ImageFont.truetype(str(f),px)
  except OSError:pass
 raise FileNotFoundError('Restore studio/Anton.ttf or install the requested system font.')
def lettering(im,s,box,ink='white',name='impact',spacing=0):
 x,y,w,h=box
 ft=font(220,name)
 dims=ft.getbbox(s)
 piece=Image.new('L',(dims[2]-dims[0]+spacing*len(s)+20,dims[3]-dims[1]+20))
 d=ImageDraw.Draw(piece)
 if spacing:
  a=10
  for c in s:
   d.text((a,10-dims[1]),c,255,ft);a+=ft.getlength(c)+spacing
 else:d.text((10-dims[0],10-dims[1]),s,255,ft)
 piece=piece.crop(piece.getbbox()).resize((round(w),round(h)),Image.Resampling.LANCZOS)
 im.paste(ink,(round(x),round(y),round(x+w),round(y+h)),piece)
exec(open('materials.py',encoding='utf-8-sig').read())
t0=time.time()
@functools.lru_cache(None)
def C(c):
 if isinstance(c,str):return tuple(int(c[i:i+2],16)/255 for i in (0,2,4))
 return c
def dim(c,x):return tuple(t*x for t in C(c))
def sub(a,b):return tuple(i-j for i,j in zip(a,b))
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def unit(a):
 d=max(sqrt(sum(i*i for i in a)),.0000001)
 return tuple(i/d for i in a)
def plus(a,b,f=1.):return tuple(i+j*f for i,j in zip(a,b))
def axis(u=1,v=0,origin=(0,0,0)):
 global U,V,O
 U,V,O=u,v,origin
def P(x,y,z):return (O[0]+x*U-y*V,O[1]+x*V+y*U,O[2]+z)
axis()
mesh=array('f')
groups={}
def commit(name):
 global mesh
 groups[name]=np.frombuffer(mesh,dtype='f').reshape(-1,12);mesh=array('f')
 print(name,len(groups[name])//3,round(time.time()-t0,1),flush=True)
@functools.lru_cache(None)
def uv(k):
 a,b,c,d=tex.get(k,(12,12,12,12));return ((a/S,d/S),(c/S,d/S),(c/S,b/S),(a/S,b/S))
def face(a,b,c,d,col,mat=0,k=None,tc=None):
 a,b,c=P(*a),P(*b),P(*c)
 if d is not None:d=P(*d)
 n=unit(cross(sub(b,a),sub(c,a)))
 if n==(0.,0.,0.) and d is not None:n=unit(cross(sub(c,a),sub(d,a)))
 if n==(0.,0.,0.):return
 f=n+C(col)
 t=tc or uv(k)
 va=a+f+t[0]+(mat,);vb=b+f+t[1]+(mat,);vc=c+f+t[2]+(mat,)
 mesh.extend(va+vb+vc if d is None else va+vb+vc+va+vc+d+f+t[3]+(mat,))
def panel(x,y,z,w,h,k,mat=1,col='ffffff'):
 face((x-w/2,y,z-h/2),(x+w/2,y,z-h/2),(x+w/2,y,z+h/2),(x-w/2,y,z+h/2),col,mat,k)
def flat(x,y,z,w,d,col,mat=0,k=None):
 face((x-w/2,y-d/2,z),(x+w/2,y-d/2,z),(x+w/2,y+d/2,z),(x-w/2,y+d/2,z),col,mat,k)
def box(x,y,z,w,d,h,col,mat=0):
 X=x+w/2;Y=y+d/2;Z=z+h/2;x-=w/2;y-=d/2;z-=h/2
 a,b,c,d=(x,y,z),(X,y,z),(X,Y,z),(x,Y,z)
 A,B,D,E=(x,y,Z),(X,y,Z),(X,Y,Z),(x,Y,Z)
 for q in [(a,b,B,A),(b,c,D,B),(c,d,E,D),(d,a,A,E),(A,B,D,E),(d,c,b,a)]:face(*q,col,mat)
def pipe(a,b,r,col,n=6,mat=0,cap=False):
 u=unit(sub(b,a));v=unit(cross(u,(0,0,1) if abs(u[2])<.95 else (1,0,0)));w=cross(u,v)
 for i in range(n+1):
  s=2*pi*i/n;o=plus(plus((0,0,0),v,r*cos(s)),w,r*sin(s))
  p,q=plus(a,o),plus(b,o)
  if i:
   face(l,p,q,m,col,mat)
   if cap:face(a,p,l,None,col,mat);face(b,m,q,None,col,mat)
  l,m=p,q
def ball(x,y,z,w,d,h,col,n=10,mat=0):
 for j in range(7):
  a=j*pi/6-pi/2
  cur=[(x+cos(i*tau/n)*w*cos(a),y+sin(i*tau/n)*d*cos(a),z+h*sin(a)) for i in range(n+1)]
  if j:
   for i in range(n):face(prev[i],prev[i+1],cur[i+1],cur[i],col,mat)
  prev=cur
def instances(name,origin,colors=None,sizes=None):
 global mesh
 base=np.frombuffer(mesh,dtype='f').reshape(-1,12)
 out=np.repeat(base[None,:,:],len(origin),axis=0)
 if sizes is not None:out[:,:,:3]*=np.array(sizes,'f')[:,None,:]
 out[:,:,:3]+=np.array(origin,'f')[:,None,:]
 if colors is not None:out[:,:,6:9]*=np.array(colors,'f')[:,None,:]
 groups[name]=out.reshape(-1,12)
 mesh=array('f')
 print(name,len(groups[name])//3,round(time.time()-t0,1),flush=True)


# Pitch. Z up. North end = Anfield Road.
flat(0,0,-.06,81,115,'24452f')
for j in range(-10,10):
 a,b=5.05*j,5.05*(j+1)
 flat(0,(a+b)*.5,0,78,b-a,'55823f' if j%2 else '49783a',2)
flat(0,53.8,0,78,6.6,'3c7b43',2);flat(0,-53.8,0,78,6.6,'3c7b43',2)
white='f9faed'
def stripe(a,b,width=.145,col=white,z=.022):
 dx=b[0]-a[0];dy=b[1]-a[1];k=width/2/hypot(dx,dy);dx*=k;dy*=k
 face((a[0]+dy,a[1]-dx,z),(b[0]+dy,b[1]-dx,z),(b[0]-dy,b[1]+dx,z),(a[0]-dy,a[1]+dx,z),col)
def arc(x,y,r,a=0,b=tau,w=.15):
 for i in range(110):
  f=a+(b-a)*i/110;g=a+(b-a)*(i+1)/110
  stripe((x+cos(f)*r,y+sin(f)*r),(x+cos(g)*r,y+sin(g)*r),w)
stripe((-34,0),(34,0));arc(0,0,9.15);arc(0,0,.105,w=.21)
for side in [-1,1]:
 axis(side)
 stripe((-34,-50.5),(-34,50.5))
 stripe((-34,50.5),(34,50.5))
 for w,h in [(20.16,16.5),(9.16,5.5)]:
  stripe((-w,50.5-h),(w,50.5-h))
  for s in [-1,1]:stripe((s*w,50.5),(s*w,50.5-h))
 arc(0,39.5,.11,w=.22);arc(0,39.5,pi*0+9.15,pi+asin(5.5/9.15),2*pi-asin(5.5/9.15))
 for s in [-1,1]:
  arc(s*34,50.5,1,pi if s>0 else 1.5*pi,1.5*pi if s>0 else 2*pi)
  x=s*34
  pipe((x,50.5,0),(x,50.5,1.57),.022,'fcf6d9')
  for j in range(32):
   r=j/32;q=(j+1)/32
   for vv in range(13):
    v0=vv/13;v1=(vv+1)/13
    def fp(u,t):return (x+.478*u,50.5+.036*sin(9*u)*u,1.57-.057*u*u-.334*t)
    face(fp(r,v1),fp(q,v1),fp(q,v0),fp(r,v0),'df0b26',19)
  ball(x,50.5,1.57,.026,.026,.018,'f8efe1',9)

  x=s*3.66
  pipe((x,50.5,0),(x,50.5,2.45),.063,white,10)
  pipe((x*1.08,52.9,0),(x*1.08,52.9,2.82),.042,'b0bac4')
  pipe((x,52.38,2.39),(x*1.08,52.9,2.82),.016,'eaeaea')
  for yy in np.arange(50.52,52.43,.118):pipe((x,yy,0),(x,yy,2.43),.0068,'d9d6cb',3)
  for zz in np.arange(.0,2.44,.116):pipe((x,50.5,zz),(x,52.4,zz),.0068,'d9d6cb',3)
 pipe((-3.69,50.5,2.45),(3.69,50.5,2.45),.064,white,10)
 for x in np.arange(-3.66,3.7,.118):
  pipe((x,52.4,0),(x,52.4,2.43),.0068,white,3)
  pipe((x,52.4,2.43),(x,50.5,2.43),.0068,white,3)
 for z in np.arange(0,2.44,.116):pipe((-3.66,52.4,z),(3.66,52.4,z),.0068,white,3)
 for y in np.arange(50.52,52.44,.118):pipe((-3.66,y,2.43),(3.66,y,2.43),.0068,white,3)
axis()
commit('Pitch')
axis(-1)
# A hand-stitched truncated icosahedron by the Kop
from scipy.spatial import ConvexHull
phi=(1+sqrt(5))/2
ico=np.array([np.roll([0,s,t*phi],k) for k in range(3) for s in [1,-1] for t in [1,-1]])
tri=ConvexHull(ico).simplices
center=np.array([33.47,49.94,.1095])
def project(a,r=.112):return tuple(center+r*a/np.linalg.norm(a))
ball(*center,.1108,.1108,.1108,'262939',26,21)
def patch(points,color):
 mid=np.mean(points,axis=0)
 def interp(a):return mid+.974*(a-mid)
 for index,val in enumerate(points):
  a,b=interp(points[index-1]),interp(val)
  for k in range(6):
   ap=a+(b-a)*k/6;bp=a+(b-a)*(k+1)/6
   for l in range(5):
    def blend(q,j):return project(mid+(q-mid)*j/5,.1134-.0018*(j/5)**6)
    face(blend(ap,l+1),blend(bp,l+1),blend(bp,l),blend(ap,l),color,21)
for i,pt in enumerate(ico):
 neigh=ico[np.abs(np.linalg.norm(ico-pt,axis=1)-2)<1.e-4]
 u=neigh[0]-pt*(pt@neigh[0])/(pt@pt);v=np.cross(pt,u)
 neigh=neigh[np.argsort(np.arctan2(neigh@v,neigh@u))]
 patch([(2*pt+q)/3 for q in neigh],'b60d22' if i%3 else '242736')
for ia,ib,ic in tri:
 a,b,c=ico[[ia,ib,ic]]
 patch([(a*2+b)/3,(a+2*b)/3,(b*2+c)/3,(b+c*2)/3,(c*2+a)/3,(c+a*2)/3],'fff9e9')
# Additional blades at the Kop corner, with a locally flattened contact patch
for j in range(87500):
 x=rng.uniform(32,35.8) if j<18500 else rng.uniform(32.823,34.55)
 y=rng.uniform(48.2,51.45) if j<18500 else rng.uniform(49.16,50.55)
 near=min(abs(x-34),abs(y-50.5),abs(hypot(x-34,y-50.5)-1) if x<34 and y<50.5 else 2)
 u=hypot(x-33.47,y-49.94)
 h=rng.uniform(.009,.023)*min(1.,u/.102)
 angle=6.2832*rng.random()
 dx=.0026*cos(angle);dy=.0026*sin(angle)
 chalk=near<.076
 if chalk and near<.065 and rng.uniform()<.47:continue
 z=.021 if chalk else 0.
 col=random.choice(['dfdeca','cecfc0','fcfbee']) if chalk else random.choice(['549248','347549','719344','558536','357635','598636'])
 face((x-dx,y-dy,z),(x+dx,y+dy,z),(x+rng.uniform(-.009,.011),y+rng.uniform(-.014,.002),z+h*(.44 if chalk else 1.)),None,col,20)
commit('Corner ball')
axis()

# The four ends have independent rakes, decks, corner splays and trusses.
steel='99a9b1';deep='242731';red='c00d29';char='424755';alum='d6dcdb'
def railing(x1,x2,y,z,h=.92):
 pipe((x1,y,z+h),(x2,y,z+h),.042,alum)
 pipe((x1,y,z+.45*h),(x2,y,z+.45*h),.029,steel)
 for x in np.linspace(x1,x2,max(2,int((x2-x1)/2)+1)):pipe((x,y,z),(x,y,z+h),.031,alum,4)
def roof(xmax,depth,front,z,name):
 isbig=name in ['main','road']
 peak=.73 if isbig else .31
 rear=front+depth
 def hf(x,y):return z+peak*(1-(x/xmax)**2)+.06*(y-front)-(.38*max(abs(x)-.83*xmax,0)*max(0,1.-(y-front)/depth) if isbig else 0.)
 def pt(x,y,dz=0):return (x,y,hf(x,y)+dz)
 def chord(a,b,r=.12,c=steel):pipe(a,b,r,c,6)
 n=32 if isbig else 24;dx=2*xmax/n
 for i in range(n):
  a=i*dx-xmax;b=a+dx
  glass=front+(13.8 if isbig else 9.4)
  for r,s,c in [(front,glass,'8b9caa'),(glass,rear,'c6d0d5' if i%2 else 'd9dfe0')]:
   face(pt(a,r),pt(b,r),pt(b,s),pt(a,s),c,10 if r==front else 4)
   for subx in np.arange(0,1,.25):
    k=a+subx*dx;chord(pt(k,r,.025),pt(k,s,.025),.058,alum)
  face(pt(a,front,-1.05),pt(b,front,-1.05),pt(b,front,.05),pt(a,front,.05),'b0b8bd')
  chord(pt(a,front,-.94),pt(b,front,-.94),.083,deep)
  chord(pt(a,front,-.11),pt(b,front,-.11),.069,'fcffff')
  for d in [0,1]:
   chord(pt(a,front,-.16-1.7*d),pt(a,rear,-.18-3*d),.13,'637684')
  for yy in np.linspace(front,rear,10)[:-1]:
   dd=depth/9
   chord(pt(a,yy,-.17),pt(a,yy+dd*.5,-1.85-(yy-front)/depth),.071)
   chord(pt(a,yy+dd*.5,-1.85-(yy-front)/depth),pt(a,yy+dd,-.17),.071)
   chord(pt(a,yy,-.22),pt(b,yy,-.22),.095,'6c7781')
  if name!='kop' and i%3!=2:
   for j in range(3):
    x=a+dx*(.18+.275*j);h=hf(x,front)
    pipe((x,front+.39,h-.11),(x,front+.39,h+.93),.051,deep)
    box(x,front+.115,h+.65,.78,.34,.81,deep)
    for k in range(2):
     box(x,front-.088,h+.464+.382*k,.68,.075,.316,'e7f4ff',3)
  if name=='kop' and (i%6 in [0,1,4,5]):
   for j in range(2):
    x=a+dx*(.29+j*.31)
    box(x,front-.07,hf(x,front)+.28,1.14,.55,.57,deep)
    box(x,front-.39,hf(x,front)+.28,.97,.14,.352,'eff7ff',3)
  for d in range(15):
   x=a+d*dx/15
   box(x,front-.036,hf(x,front)-.71,.038,.07,1.43,'818996')
  if name in ['main','road','kop']:
   for k in range(1,5):
    x=a+dx*k/5;chord(pt(x,front,-.26),pt(x,glass,-.26),.072,'353944')
   for y in np.arange(front+.6,glass,1.48):
    chord(pt(a,y,-.32),pt(b,y,-.32),.076,'414653')
  for y in np.arange(glass,rear-.1,.74):
   s=min(rear,y+.731);low=-2.8-.015*(y-front)
   face(pt(a,y,low),pt(b,y,low),pt(b,s,low),pt(a,s,low),'918878' if name!='kop' else '777878',4)
   if i%3==1 and int((y-glass)/.74)%12==0:
    x=(a+b)*.5
    box(x,y+.38,hf(x,y)+low-.09,.217,.217,.13,'fffbef',3)
  for h in (glass-.4,glass+.12):
   chord(pt(a,h,-2.86),pt(b,h,-2.86),.26,'353b45')
  if i%4==1:
   x=(a+b)*.5;y=front+4.;h=hf(x,y)
   for v in [-1,1]:chord((x+.37*v,y,h-.31),(x+.37*v,y,h-2.18),.039,deep)
   for k in range(6):
    box(x,y-.038*k,h-2.14-k*.283,.91,.6,.265,'161923')
    box(x,y-.32-.038*k,h-2.13-k*.283,.82,.04,.211,'363740')

  # roof bow truss and cables
  framecolor='343841' if name=='kop' else '727982'
  cy=front+depth*(.46 if isbig else (.041 if name=="kop" else .73))
  def bow(x,dy=0):return pt(x,cy+dy,(8.9 if isbig else (6.8 if name=="kop" else 3.2))*(1-(x/xmax)**2)+.55)
  for dy in [-1.23,1.23]:
   chord(pt(a,cy+dy,.34),pt(b,cy+dy,.34),.24,framecolor)
   chord(pt(a,cy+dy,.34),bow((a+b)*.5),.131,framecolor)
   chord(bow((a+b)*.5),pt(b,cy+dy,.34),.131,framecolor)
  chord(bow(a),bow(b),.25,framecolor)
  chord(pt(a,cy-1.23,.34),pt(a,cy+1.23,.34),.16,alum)
  if i%3==1:
   chord(bow(a),pt(a,front+.25),.104)
   chord(bow(a),pt(a,rear),.104)
  if i in (0,n-1):
   x=a if i==0 else b
   face(pt(x,front),pt(x,rear),pt(x,rear,-6),pt(x,front,-3),'6c7b8a')
   for q in (-1,1):chord((x,cy+q*2,-1),pt(x,cy+q,1),.6,alum)
 # overhead badges and fascia
 if name=='sir':
  panel(0,front-.106,z+peak-.68,19.35,1.35,name)
 else:panel(0,front-.141,z+peak-.62,1.36,1.84,'crest')
 for i in range(10 if name=='kop' else 0):
  x=(.1+.2*i-1)*xmax
  box(x,front+.29,hf(x,front)-1.93,xmax*.2,.14,.98,'9a0d1e')
  panel(x,front+.193,hf(x,front)-1.93,xmax*.2-.1,.955,['sc','reds','visit','sc','sc'][i%5])

 # Rear cladding and brick piers
 box(0,rear-.2,z*.52,2*xmax,.64,z*1.18,'763e31',5)
 for x in np.arange(-xmax+1,xmax,4):
  box(x,rear-1,z*.82,.45,1.49,z*.54,'616779')
  box(x,rear-1.03,z*.969,4.01,.61,z*.23,'3f4a58')
 for a in np.arange(-xmax+1,xmax,5.2):
  box(a,rear+.39,z*.51,.46,.74,z*1.09,'a66b50',5)
  for zz in [3,8,z*.63,z*.86]:box(a+2.56,rear+.21,zz,4.48,.31,2.36,'395367',6)
  box(a+2.56,rear+.45,z*.9,.24,.13,1.39,'ffca81',3)
 box(0,rear+.31,z*1.007,xmax*2,.88,2.72,'909da5')
 for level in [7.,z*.7]:
  box(0,rear+.7,level,2*xmax,.52,.46,'b5b0aa')
 for s in [-1,1]:
  for j in range(8):
   x=(xmax-9)*s+j*.36
   box(x,rear+2,1+j*1.02,5.36,3.97,2.4,'74402f')
 if name=='road':
  face((37.5,rear+1.24,z*.57-3.45),(32.5,rear+1.24,z*.57-3.45),(32.5,rear+1.24,z*.57+3.45),(37.5,rear+1.24,z*.57+3.45),'ffffff',1,'crest')
 if name=='kop':
  box(0,rear+.83,z*.589,35,.62,9.6,'b60a20')
  face((16,rear+1.18,z*.59-2),(-16,rear+1.18,z*.59-2),(-16,rear+1.18,z*.59+2),(16,rear+1.18,z*.59+2),'ffffff',1,'tag3')
 for s in [-1,1]:
  box(xmax*s,(front+rear)/2+14,z*.39,1,depth-28,z*.86,'874532',5)
  for i in range(5):
   box(s*(xmax+.1),rear-i*2-2,z*.91-i*1.1,1.3,2.1,5+i*2.2,'8896a2')
def stand(name,u,v,front,width,tier,rz,rw,rd):
 axis(u,v)
 origins=[];colors=[]
 signs=Image.new('L',(440,150))
 if name=='kop':
  for i,l in enumerate('LFC'):
   lettering(signs,l,(83+i*99,46,53,60),255,'arialbd')
  d=ImageDraw.Draw(signs)
  for x in (154,254,354):d.polygon([(x-7,101),(x,96),(x+7,101),(x,106)],255)
 if name=='sir':
  d=ImageDraw.Draw(signs)
  for x in [76,220,364]:
   signs.paste(bars.getchannel('A').resize((93,88),Image.Resampling.LANCZOS),(x-47,32))

 for idx,(start,bottom,count,step,rise,half,blocks) in enumerate(tier):
  end=start+count*step;top=bottom+rise*count
  gap=2.35 if idx else .55
  for j in range(count):
   y=start+step*(j+.5);z=bottom+j*rise
   span=min(half,width+.84*(y-front));ds=(2*half)/blocks
   cut=(name=='main' and idx==0 and j<13)
   for a,b in ([(-span,-2.15),(2.15,span)] if cut else [(-span,span)]):
    if a>=b:continue
    flat((a+b)/2,y,z,b-a,step,'3d3740')
    face((a,y-step/2,z-rise),(b,y-step/2,z-rise),(b,y-step/2,z),(a,y-step/2,z),'6a6162')
   for bi in range(blocks):
    a=-half+bi*ds
    low=max(-span,a+.63);hi=min(span,a+ds-.63)
    tunnel=idx>0 and 3<=j<=8 and bi%2==0 or idx==0 and (14 if name=='kop' else count//2)<=j<(20 if name=='kop' else count//2+6) and bi%2==1 and (name!='kop' or j<count//2+6)
    if -span<a<span and not (cut and abs(a)<2.9):
     for kk in [-1,1]:
      zp=z+.012+kk*rise*.245+.09
      box(a,y+kk*step/4,zp-.14,1.24,step/2,.28,'9b9390')
      flat(a,y+kk*step/4-step*.20,zp+.005,1.20,.068,'edbd50')
     if j%5==0 and j+4<count:
      pipe((a,y,z+.81),(a,y+step*3.8,z+.81+rise*3.8),.036,'e8b545',4)
      for row in (0,3.8):pipe((a,y+step*row,z+rise*row),(a,y+step*row,z+.81+rise*row),.031,'e8b545',4)
     if tunnel and abs(a)<span-2:
      low=max(low,a+2.16)
      box(a+1.21,y,z+.08,1.8,step,.31,'1a1721')
      if (idx==0 and j==(19 if name=='kop' else count//2+5)) or (idx>0 and j==8):
       box(a+1.21,y,z+.44,2.02,.54,1.23,'251f2a')
       box(a+1.21,y-.32,z+1.06,2.1,.18,.22,'f2f3e5')
       box(a+1.21,y-.44,z+1.06,.61,.07,.195,'1ab184',3)
    for m in range(int((hi-low)/.495)):
     x=low+.25+m*.495
     if (cut and abs(x)<2.38) or (name=='main' and idx==0 and j<7 and abs(x)<16):continue
     wh=False
     if name=='kop' or (name=='sir' and idx==0) or (name=='main' and idx==2):
      px=int(220+218*x/half);py=int(149-j*150/count)
      wh=signs.getpixel((px,py))>100
     c='f5efde' if wh else random.choice(['d10729','ca0b24','cc1127','c40921','e01129'])
     origins.append(P(x,y,z))
     colors.append(dim(c,random.uniform(.80,1.087)*(1.-.18*(j/count)**3)))
  # tier slab, hospitality windows
  if idx:
   box(0,start+.20,bottom-.73,half*2,.5,1.38,'87162a')
   railing(-half,half,start+.04,bottom,.88)
   for i,x in enumerate(np.linspace(-half+7,half-7,9)):panel(x,start-.066,bottom-.71,(half*2-1)/9,1.3,['visit','sc','sc','reds'][i%4])
   box(0,start+3,bottom-2.38,half*2,.26,2.42,'202936',6)
   for x in np.arange(-half,half,2.7):
    box(x,start+2.73,bottom-2.39,.10,.35,2.45,'888c90')
    box(x+1.17,start+2.78,bottom-1.94,1.72,.05,.082,'ffd9a2',3)
   face((-half,start,bottom-1.26),(half,start,bottom-1.26),(half,end,top-1.5),(-half,end,top-1.5),char)
  box(0,end+.05,top+1.47,half*2,.15,3.24,'3b303a')
  if idx==len(tier)-1:
   box(0,end+.4,(rz+2+top)*.5,half*2,.6,rz+2-top,'303845')
   for h in np.arange(top+3.65,rz+2,.56):box(0,end-.06,h,half*2,.24,.11,'606b7c')
   for x in np.arange(-half,half,5.5):
    pipe((x,end-.4,top),(x,end-.4,rz+2),.162,'7b8793')
    pipe((x,end-.4,top+2.6),(x+5.5,end-.4,rz+2.),.096,'556274')
  if idx==len(tier)-1:
   for x in np.arange(-half,half,3):
    box(x,end,top+2.31,.28,.31,4.2,'595869')
    box(x+1,end-.08,top+2.44,1.46,.12,.16,'ffdeb2',3)
 # perimeter
 for i in range(10):
  x=(-.9+i*.2)*width
  if name=='main' and abs(x)<15:continue
  box(x,front-.49,.48,width*.2,.26,.99,'21212a')
  panel(x,front-.634,.49,width*.2-.06,.87,['sc2','sc2','sc','sc2','sc2'][i%5],7)
 roof(rw,rd,front-3,rz,name)
 commit(name)
 # Curved backs, flip-up seat pans and black metal stanchions
 for l in range(4):
  x=-.222+l*.111;a=x+.111
  def pt(u,b):
   z=[.26,.677,.758][b];w=abs(u/.222)
   return (u,.127+.026*b-.069*w*w,z-.066*w**5)
  for b in range(2):
   face(pt(x,b),pt(a,b),pt(a,b+1),pt(x,b+1),'ededed' if not b else 'fffafa')
  face(pt(x,2),pt(a,2),plus(pt(a,2),(0,.042,0)),plus(pt(x,2),(0,.042,0)),'ffffff')
 face((-.19,-.18,.256),(.19,-.18,.256),(.195,.042,.534),(-.195,.042,.534),'d7d2d1')
 face((-.19,.042,.534),(.19,.042,.534),(.194,.092,.52),(-.194,.092,.52),'ffffff')
 face((-.026,.125,0),(.026,.125,0),(.026,.125,.462),(-.026,.125,.462),'2c292d')

 instances(name+' seats',origins,colors)
stand('main',0,1,40,56,[(40,.63,35,.76,.319,69,12),(59.6,14,12,.78,.424,71,12),(65,22,32,.78,.48,73,12)],43,75,56)
stand('road',1,0,56,40,[(56,.62,30,.76,.32,55,10),(72,13.4,37,.78,.47,62,12)],35.2,64,51)
stand('sir',0,-1,39.8,56,[(39.8,.64,30,.74,.32,65.5,12),(55,13.2,26,.78,.46,65.5,12)],30,67,42)
stand('kop',-1,0,56,40,[(56,.60,68,.73,.37,56,11)],30.6,57,56)
axis()


# Players' tunnel from gallery reference and matchday photography
axis(0,-1)
for s in [-1,1]:
 box(2.12*s,-53.81,1.66,.125,9.62,3.35,'e7e6e1')
 box(2.03*s,-53.73,.091,.14,9.49,.183,'afada7')
 box(s*1.71,-49.31,1.05,.67,.48,2.12,'e9e8e5')
 box(s*1.36,-49.52,1.057,.075,.086,2.113,'9d0418')
 box(s*1.39,-48.58,1.04,.066,1.76,2.08,'a00a19')
 box(s*1.397,-48.58,1.04,.087,1.61,1.93,'74101b')
 pipe((1.334*s,-48.18,.89),(1.334*s,-48.18,1.25),.015,'cab7a4',9)
 for k in range(3):
  box(2.053*s,-51.47-k*1.82,1.14,.072,1.12,2.26,'aaa5a1')
  box(2.005*s,-51.47-k*1.82,1.14,.05,1.016,2.18,'ab1525')
  pipe((1.952*s,-51.17-k*1.82,.92),(1.952*s,-51.17-k*1.82,1.21),.015,'b4b1a6')
 # Low sloped tunnel walls to the pitch
 x=s*1.48
 face((x,-49.09,0),(x,-38.32,0),(x,-38.32,1.65),(x,-49.09,2.32),'a40b1c')
 face((x,-49.09,2.32),(x,-38.32,1.65),(x+.36*s,-38.32,1.65),(x+.36*s,-49.09,2.32),'c71021')
 box(x*.997,-43.705,.093,.031,10.73,.186,'f7f1ea')
 a=x*.993;y=-42.858;d=-4.28*s
 face((a,y-d,.472),(a,y+d,.472),(a,y+d,1.556),(a,y-d,1.556),'ffffff',1,'tag1' if s<0 else 'tag2')
 box(1.647*s,-38.33,.819,.371,.08,1.65,'b91523')
 box(1.837*s,-43.6,.776,.125,10.55,1.531,'aa1026')
 for m in range(7):
  yy=-38.43-1.74*m
  hh=1.656+.0621*(-38.32-yy)
  box(x*.996,yy,hh*.51,.011,.016,hh*.979,'7d0011')
  for dz in [.213,hh-.063]:
   pipe((x*.99,yy,dz),(x*.98,yy,dz),.008,'b1b3b1',7,0,True)
 box(1.909*s,-39.65,.744,.183,2.64,1.49,'eeefef')
 box(2.01*s,-39.39,.802,.116,1.83,1.137,'aa122a')
box(0,-49.307,2.716,4.26,.496,1.308,'eeede9')
box(0,-49.584,2.087,2.817,.126,.076,'900519')
box(0,-49.599,2.533,.848,.076,.854,'e7e8e5')
# Enamel plaque with slim aluminium frame and recessed fasteners
panel(0,-49.642,2.533,.770,.816,'sign')
for s in (-1,1):
 for sy in (-1,1):pipe((s*.408,-49.657,2.534+.402*sy),(s*.408,-49.664,2.534+.402*sy),.0067,'938674',8,0,True)
box(0,-53.89,3.375,4.25,9.33,.126,'dfdfdf')
box(0,-46.25,2.214,3.96,6.24,.168,'841021')
for k in range(4):
 y=-50.04-k*1.89
 for x in [-1.08,1.08]:
  pipe((x,y,3.292),(x,y,3.31),.097,'fffde9',16,3,True)
  box(x,y-.69,3.3,1.44,.028,.056,'8a8a8a')
for j in range(3):
 box(0,-48.6+j*2.2,2.106,1.865,.05,.028,'fff9ef',3)
flat(0,-53.838,.017,4.1,8.65,'8f8f94',8)
flat(0,-43.928,.025,2.96,11.246,'7e2b31',8)
flat(0,-43.944,.012,4.12,11.25,'3e292e',8)

# dugouts
axis(0,1)
box(0,43.09,2.423,4.25,.18,.59,'8d101d')
panel(0,42.988,2.423,4.13,.582,'portal')
for s in [-1,1]:
 for j in range(14):
  y=38.38+j*.337;z=1.655+.125*(y-38.38)
  box(1.687*s,y,z,.413,.349,.198,'bf0d1e')
  box(1.986*s,y,z*.5,.23,.348,z,'e0192a')
axis()
commit('Players Tunnel')
exec(open('benches.py',encoding='utf-8-sig').read())
axis()
for sx in [-1,1]:
 for sy in [-1,1]:
  # corner infills, service stairwells, turnstile portals
  box(69*sx,73*sy,12,2,25,26,'4a5260')
  box(56*sx,81*sy,12,24,2,26,'333d4a')
  for zz in [2,10,18,24]:
   box(63*sx,73*sy,zz,11,14,1,'717680')
   box(63*sx,65.95*sy,zz+1,11,.25,1.49,'282835')
  for j in range(10):
   a=39+j*1.54;b=55+j*1.54
   box(sx*a,sy*b,1+j*.68,2.5,2.5,2+j*1.34,'311e29')
   box(sx*a,sy*b,2+j*1.36,2.63,2.63,.19,'716576')
  for j in range(6):
   box(60*sx,(64+j*2.5)*sy,20,.6,.6,19,'656c76')
  box(sx*61,sy*73,24.15,4,15,3.2,'252c38')
  box(sx*59.8,sy*73,17.1,1.07,15,16,'232537')
  for z in [12,17,22]:box(sx*59.2,sy*73,z,.17,15,.4,'9c1633')
  for j in range(7):box(58.87*sx,sy*(67+2*j),24.27,.12,1.57,.22,'fff6dd',3)
commit('Corner stands')
exec(open('locker.py',encoding='utf-8-sig').read())
# Rows of terraced housing, brick party walls, chimneys and roof lights
flat(0,0,-1.58,2600,2600,'404952',9)
box(0,0,-1.04,214,239,1.32,'777675',9)
for i in [-1,1]:
 for j in [-1,1]:
  for k in range(7):
   a=k*.22
   pipe((i*(88+3*cos(a)),j*(107+3*sin(a)),-.54),(i*(88+3*cos(a)),j*(107+3*sin(a)),6),.134,steel)
   ball(i*(88+3*cos(a)),j*(107+3*sin(a)),6,1.24,1.28,1.9,'325642',6)
for j in range(75):
 a=j*7.5-275
 for s in [-1,1]:
  flat(a,s*124,-1.551,3.4,.16,'b5ada6');flat(s*111,a,-1.551,.15,3.25,'b5ada6')
for s in (-1,1):
 axis(s)
 for k in range(31):
  x=-104+k*6.9
  box(x,118,.94,.102,.102,5.,steel)
  box(x,118,3.46,.79,.52,.14,'ffdda3',3)
axis()
commit('Plaza')

from pathlib import Path
for module in ['metalwork.py','gates.py','honours.py','facade.py','streets.py']:
 if Path(module).exists():exec(Path(module).read_text(encoding='utf-8-sig'))
np.savez_compressed('model.npz',**groups)
print('MB',sum(m.nbytes for m in groups.values())/1e6)

