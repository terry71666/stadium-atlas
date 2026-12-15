"""Etihad miniature. Metres. X east, Y north, Z up. RGB colours are specified in sRGB."""
import sys,os,math,json,random,time
from pathlib import Path
from functools import lru_cache
import numpy as np
from math import sin,cos,pi,sqrt,atan2
from contextlib import contextmanager
from PIL import Image,ImageDraw,ImageFont
ROOT=Path(__file__).resolve().parent;os.chdir(ROOT)
D=ROOT/'build'; D.mkdir(exist_ok=True)
OUT=D
X=np.array([1.,0.,0.]);Y=np.roll(X,1);Z=np.roll(X,2);O=X*0;T=2*pi
def V(*xyz):return np.asarray(xyz,dtype=float)
def unit(x):return x/np.maximum(1e-12,np.linalg.norm(x,axis=-1,keepdims=True))
def dr(a):return np.array([cos(a),sin(a),0.])
def tp(a):return np.array([-sin(a),cos(a),0.])
def turn(a):return np.array((dr(a),tp(a),Z)).T
def axis(n,a):
 x,y,z=unit(n);c=cos(a);s=sin(a);d=1-c
 return np.array(((c+x*x*d,x*y*d-z*s,x*z*d+y*s),(y*x*d+z*s,c+y*y*d,y*z*d-x*s),(z*x*d-y*s,z*y*d+x*s,c+z*z*d)))
@lru_cache(None)
def rgb(c):
 c=c.strip('#')
 if len(c)==3:c=''.join(x*2 for x in c)
 return np.array([int(c[i:i+2],16)/255 for i in (0,2,4)])
def color(c):return rgb(c) if isinstance(c,str) else np.asarray(c)
def tone(c,s):return np.clip(color(c)*s,0,1)
W='f9fbff';NAV='082844';INK='101821';BLUE='61b7ee';MET='aebcc8';DARK='26323e';SLATE='647584'
# surface types
MAT,METAL,LAMP,GLASS,ROOF,CAST,GRID,IMG,INKED,LIT,GRASS,PAVE,TOWER,TILE,CLOTH,ETC,BRONZE,PLATE,OAK,SEAT,WATER,BOARD,NET,STITCH,SCREEN,FOIL,GOLD,RUBBER,ASPHALT,NEON,CARPET=range(31)
AT=6144
@lru_cache(None)
def font(size,face='reg'):
 f={'reg':'arialbd.ttf','soft':'arial.ttf','black':'ariblk.ttf','din':'bahnschrift.ttf','cond':'impact.ttf','zh':'HarmonyOS_Sans_SC_Bold.ttf','medium':'HarmonyOS_Sans_SC_Medium.ttf','light':'HarmonyOS_Sans_SC_Regular.ttf','serif':'georgiab.ttf','num':'arialbd.ttf','italic':'arialbi.ttf','narrow':'ARIALNB.TTF'}.get(face,face)
 for path in [Path(os.environ.get('WINDIR','C:/Windows'))/'Fonts'/f,ROOT.parent/'Anton.ttf']:
  try:return ImageFont.truetype(str(path),int(size))
  except OSError:pass
 raise FileNotFoundError('Restore studio/Anton.ttf or install your own typeface.')
def fit(label,w,h,face='reg',fg='white',bg=None,pad=0,stroke=0,out=None):
 im=Image.new('RGBA',(w,h),bg or (255,255,255,0));fn=font(min(780,max(h*2,96)),face);box=fn.getbbox(label,stroke_width=stroke)
 img=Image.new('RGBA',(max(1,box[2]-box[0]+8),max(1,box[3]-box[1]+8)),bg or (255,255,255,0))
 ImageDraw.Draw(img).text((4-box[0],4-box[1]),label,font=fn,fill=fg,stroke_width=stroke,stroke_fill=out)
 im.paste(img.resize((w-pad*2,h-pad*2),Image.Resampling.LANCZOS),(pad,pad))
 return im
class Sheet:
 def __init__(self):self.can=Image.new('RGBA',(AT,AT),(15,34,48,0));self.rect={};self.rows=[];self.sky=np.zeros(AT//4,dtype='i')+6
 def put(self,key,img):
  if key in self.rect:return
  w,h=img.size
  from scipy.ndimage import maximum_filter1d
  n=(w+15)//4;heights=maximum_filter1d(self.sky,n)[n//2:len(self.sky)-n+1+n//2]
  ix=int(heights.argmin());x=ix*4+6;y=int(self.sky[ix:ix+n].max())
  if y+h+5>=AT:raise MemoryError((key,y+h))
  self.sky[ix:ix+n]=y+h+12
  self.can.paste(img,(x,y))
  for k in range(1,5):
   self.can.paste(img.crop((0,0,w,1)),(x,y-k));self.can.paste(img.crop((0,h-1,w,h)),(x,y+h+k-1))
   self.can.paste(img.crop((0,0,1,h)),(x-k,y));self.can.paste(img.crop((w-1,0,w,h)),(x+w+k-1,y))
  self.rect[key]=[x/AT,y/AT,w/AT,h/AT]
 def uv(self,name,u):
  x,y,w,h=self.rect[name]
  return (x,y)+np.asarray(u)*(w,h)
 def save(self):
  self.can.save(D/'atlas.png',compress_level=1)
  (D/'atlas.json').write_text(json.dumps(self.rect), encoding='utf-8')
  print('atlas',len(self.rect),self.sky.max())
atlas=Sheet()
def txt(s,w=600,h=76,face='reg',fg='white',bg=None):
 key=f'{s}_{w}_{h}_{face}_{fg}_{bg}'
 if key not in atlas.rect:atlas.put(key,fit(s,w,h,face,fg,bg,3))
 return key
group='shell';parts={};copies={};loc=O;R=np.eye(3);cnt=0
def use(g):
 global group
 group=g
@contextmanager
def at(o,rot=0):
 global loc,R
 p,m=loc,R;loc=p+R@np.asarray(o);R=m@(turn(rot) if np.isscalar(rot) else rot)
 try:yield
 finally:loc,R=p,m
def put(name,p,angle=0,scale=(1,1,1),c=W):
 pt=loc+R@p;angle+=atan2(R[1,0],R[0,0])
 copies.setdefault((group,name),[]).append([*pt,cos(angle),sin(angle),*np.broadcast_to(scale,3),*color(c)])
def many(name,ps,angle=0,scale=1,c=W):
 ps=np.asarray(ps);a=np.zeros((len(ps),11),'f');a[:,:3]=ps@R.T+loc;angle=np.asarray(angle)+atan2(R[1,0],R[0,0]);a[:,3]=np.cos(angle);a[:,4]=np.sin(angle);a[:,5:8]=scale;a[:,8:]=color(c)
 copies.setdefault((group,name),[]).extend(a)
def mesh(pos,idx,c,m=MAT,n=None,uv=None,oc=1.):
 # indexed meshes, typed interleaved float array
 p=np.array(pos,dtype='f').reshape(-1,3);i=np.asarray(idx,dtype='u4').reshape(-1,3)
 if n is None:
  f=p[i];norm=unit(np.cross(f[:,1]-f[:,0],f[:,2]-f[:,0]));n=np.zeros_like(p)
  for j in range(3):np.add.at(n,i[:,j],norm)
  n=unit(n)
 q=np.empty((len(p),13),'f')
 q[:,:3]=p@R.T+loc;q[:,3:6]=np.asarray(n).reshape(-1,3)@R.T;q[:,6:9]=color(c).reshape(-1,3)
 q[:,9:11]=0 if uv is None else np.asarray(uv).reshape(-1,2)
 q[:,11]=np.asarray(m).reshape(-1);q[:,12]=np.asarray(oc).reshape(-1)
 parts.setdefault(group,[]).append((q,i))
 if len(parts[group])>5000:combine(group)
def combine(k):
 todo=parts[k];v=[];f=[];n=0
 for a,b in todo:
  v.append(a);f.append(b+n);n+=len(a)
 parts[k]=[(np.concatenate(v),np.concatenate(f))]
 return parts[k][0]
uplane=np.array([[0,1],[1,1],[1,0],[0,0]],float);itri=np.array([[0,1,2],[2,3,0]],'u4')
def quad(a,b,d,e,c,m=MAT,tex=None,oc=1,n=None):
 p=np.array([a,b,d,e]);mesh(p,itri,c,m,unit(np.cross(p[1]-p[0],p[3]-p[0])) if n is None else n,atlas.uv(tex,uplane) if tex else uplane,oc)
def face(p,u,v,c,m=MAT,tex=None,oc=1):
 p=np.array(p);u=np.array(u)*.5;v=np.array(v)*.5
 quad(p-u-v,p+u-v,p+u+v,p-u+v,c,m,tex,oc)
def decal(k,p,u,v,c='ffffff',m=INKED):face(p,u,v,c,m,k)
def quads(p,c,m=MAT,oc=1,uv=None,ns=None):
 p=np.asarray(p).reshape(-1,4,3);k=len(p)
 if k==0:return
 if ns is None:ns=unit(np.cross(p[:,1]-p[:,0],p[:,3]-p[:,0]))
 co=color(c)
 if co.size==k*3:co=np.repeat(co.reshape(k,3),4,axis=0)
 if np.size(oc)==k:oc=np.repeat(oc,4)
 if np.size(m)==k:m=np.repeat(m,4)
 if np.size(ns)==k*3:ns=np.repeat(ns,4,axis=0)
 if uv is None:uv=np.tile(uplane,(k,1))
 mesh(p,itri[None,:,:]+np.arange(k,dtype='u4')[:,None,None]*4,co,m,ns,uv,oc)
cube=np.array([[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],float)*.5
sides=np.array([[0,3,2,1],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])
bb=cube[sides];bn=np.array([-Z,Z,-Y,X,Y,-X])
def box(p,wh,c,m=MAT,a=0,oc=1):
 r=turn(a) if np.isscalar(a) else np.array(a)
 quads((bb*wh)@r.T+p,c,m,oc,ns=bn@r.T)
def boxes(p,wh,c,m=MAT,a=0,oc=1):
 p=np.array(p).reshape(-1,3);k=len(p)
 if not k:return
 v=bb[None,:,:,:]*np.asarray(wh).reshape(-1,1,1,3)
 if not np.isscalar(a) or a!=0:
  v=np.broadcast_to(v,(k,6,4,3));co=np.cos(a);si=np.sin(a);x=v[:,:,:,0];y=v[:,:,:,1]
  v=np.stack((x*np.reshape(co,(-1,1,1))-y*np.reshape(si,(-1,1,1)),x*np.reshape(si,(-1,1,1))+y*np.reshape(co,(-1,1,1)),np.broadcast_to(v[:,:,:,2],(k,6,4))),axis=-1)
 if color(c).size==k*3:c=np.repeat(color(c).reshape(k,3),6,axis=0)
 if np.size(oc)==k:oc=np.repeat(oc,6)
 quads(v+p[:,None,None,:],c,m,oc)
def grid(P,c,m=MAT,flip=False,uv=None,tex=None,oc=1,N=None):
 p=np.asarray(P);a,b,_=p.shape
 k=np.arange(a*b,dtype='u4').reshape(a,b)[:-1,:-1].reshape(-1,1,1)
 idx=k+np.array([[0,1,b+1],[b+1,b,0]],'u4')
 if flip:idx=idx[:,:,::-1]
 if N is None:N=unit(np.cross(np.gradient(p,axis=1),np.gradient(p,axis=0)))*(-1 if flip else 1)
 if uv is None:uv=np.stack(np.meshgrid(np.linspace(0,1,b),np.linspace(1,0,a)),axis=2)
 if tex:uv=atlas.uv(tex,uv)
 mesh(p,idx,c,m,N,uv,oc)
def beams(p,q,r,c,m=METAL,s=6,caps=False,r2=None,oc=1):
 p=np.array(p,dtype=float).reshape(-1,3);q=np.array(q,dtype=float).reshape(-1,3);p,q=np.broadcast_arrays(p,q);k=len(p)
 if not k:return
 w=unit(q-p);u=unit(np.cross(w,np.where((np.abs(w[:,2])>.88)[:,None],Y,Z)));v=np.cross(w,u)
 a=np.arange(s)*T/s;n=u[:,None]*np.cos(a)[None,:,None]+v[:,None]*np.sin(a)[None,:,None]
 bot=p[:,None]+np.asarray(r).reshape(-1,1,1)*n;top=q[:,None]+np.asarray(r if r2 is None else r2).reshape(-1,1,1)*n
 f=np.arange(s,dtype='u4');g=np.roll(f,-1);f0=np.stack((f,g,g+s,g+s,f+s,f),1).reshape(-1,3)
 per=2*s
 if caps:
  extra=np.stack((f*0+2*s,g+2*s,f+2*s),1)[1:-1]
  f0=np.vstack((f0,extra,extra[:,::-1]+s));per+=2*s
 idx=(np.arange(k,dtype='u4')[:,None,None]*per)+f0[None]
 P=np.concatenate((bot,top),1);ns=np.concatenate((n,n),1)
 if caps:
  P=np.concatenate((P,P),1);ns=np.concatenate((ns,-np.broadcast_to(w[:,None],n.shape),np.broadcast_to(w[:,None],n.shape)),1)
 if color(c).size==k*3:c=np.repeat(color(c).reshape(k,3),per,axis=0)
 if np.size(oc)==k:oc=np.repeat(oc,per)
 mesh(P,idx,c,m,ns,None,oc)
def rod(a,b,r,c,m=METAL,s=10,caps=False,r2=None,oc=1):beams(a,b,r,c,m,s,caps,r2,oc)
def cyl(p,r,h,c,m=MAT,s=36,oc=1):rod(np.array(p)-Z*h/2,np.array(p)+Z*h/2,r,c,m,s,True,oc=oc)
def path(ps,r,c,m=METAL,s=8,closed=False,oc=1):
 ps=np.asarray(ps);ps=np.vstack([ps,ps[0]]) if closed else ps
 beams(ps[:-1],ps[1:],r,c,m,s,oc=oc)
def ring(p,r,t,c,m=METAL,s=60,sides=6,u=X,v=Y):
 a=np.arange(s)*T/s;ps=np.array(p)+r*(np.cos(a)[:,None]*u+np.sin(a)[:,None]*v)
 path(ps,t,c,m,sides,True)
def lathe(p,profile,c,m=METAL,s=48,sy=1,angle=T):
 a=np.linspace(0,angle,s+1);d=np.stack([np.cos(a),np.sin(a)*sy,a*0],1)
 ps=np.array([p+r*d+z*Z for r,z in profile]);grid(ps,c,m)
def orb(p,xyz,c,m=MAT,s=16,t=9,a=0,oc=1):
 v,u=np.meshgrid(np.linspace(-pi/2+.0001,pi/2-.0001,t+1),np.linspace(0,T,s+1),indexing='ij')
 sp=np.stack((np.cos(u)*np.cos(v),np.sin(u)*np.cos(v),np.sin(v)),2);r=turn(a) if np.isscalar(a) else np.asarray(a)
 grid((sp*xyz)@r.T+p,c,m,N=unit(sp/xyz)@r.T,oc=oc)
def pillow(p,xyz,r,c,m=SEAT,a=0,s=3,oc=1):
 b=np.array(xyz)*.5;r=min(min(b)*.995,r);rot=turn(a) if np.isscalar(a) else np.asarray(a)
 u=np.linspace(0,pi/2,s+1)
 def coord(h):return np.r_[np.linspace(-h,-h+r,s+1),np.linspace(h-r,h,s+1)]
 for n in bn:
  i=np.argmax(abs(n));j=(i+1)%3;k=(i+2)%3;U=np.eye(3)[j];V0=np.eye(3)[k]*n[i];x,y=np.meshgrid(coord(b[j]),coord(b[k]));P=x[:,:,None]*U+y[:,:,None]*V0+n*b[i]
  inner=np.clip(P,-b+r,b-r);N=unit(P-inner)
  grid((inner+N*r)@rot.T+p,c,m,N=N@rot.T,oc=oc)
def ribbon(a,b,col,m=MAT,oc=1):
 p=np.stack((a[:-1],a[1:],b[1:],b[:-1]),axis=1)
 quads(p,col,m,oc)
def curve(p0,p1,p2,p3,n=16):
 t=np.linspace(0,1,n)[:,None];return (1-t)**3*p0+3*(1-t)**2*t*p1+3*(1-t)*t*t*p2+t**3*p3
def write():
 info={}
 for k in parts:
  a,b=combine(k);assert np.all(np.isfinite(a)),k
  np.save(D/(k+'.v'),a);np.save(D/(k+'.i'),b)
  info[k]=[int(len(a)),len(b)]
  del a,b
 inst={}
 for (g,k),rows in copies.items():
  assert k in info,k
  a=np.array(rows,'f');np.save(D/(g+'__'+k),a)
  inst[g+'__'+k]=len(a)
 (D/'groups.json').write_text(json.dumps([info,inst]))
 print('indexed mesh',sum(v[0] for v in info.values()),'tri',sum(v[1] for v in info.values()),'instances',sum(inst.values()),'drawn tri',sum(v*info[k.split('__')[1]][1] for k,v in inst.items())+sum(v[1] for k,v in info.items() if not k.startswith('_')),flush=True)
 atlas.save()

