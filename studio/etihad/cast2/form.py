"""Static statuary armatures, metric world coordinates. Z up, looking toward -Y."""
import sys
from pathlib import Path
K=Path(__file__).resolve().parent;sys.path.insert(0,str(K.parent))
from craft import *
from scipy.spatial.transform import Rotation
from collections import defaultdict
from scipy import sparse
S=K/'stock'
work=K/'work';work.mkdir(exist_ok=True)
dest=work
def R(axis0,degs):return axis(unit(np.array(axis0)),degs*pi/180)
def rot(a=0,b=0,c=0):return R(Z,c)@R(Y,b)@R(X,a)
def smooth(x):
 x=np.clip(x,0,1);return x*x*(3-2*x)
def step(a,b,v):return smooth((v-a)/(b-a))
def g(x):return np.exp(-x*x)
def norm(p,f):
 ang=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]])
 v=ang if f.shape[1]==3 else ang+np.cross(p[f[:,2]]-p[f[:,0]],p[f[:,3]]-p[f[:,0]])
 s=np.stack([np.bincount(f.ravel(),weights=np.repeat(v[:,i],f.shape[1]),minlength=len(p)) for i in range(3)],1)
 return unit(s)
@lru_cache(None)
def src():
 v=[];f=defaultdict(list)
 for line in (S/'3dobjs/base.obj').read_text().splitlines():
  if line.startswith('v '):v.append(list(map(float,line.split()[1:])))
  if line.startswith('g '):k=line[2:]
  if line.startswith('f '):f[k].append([int(x.split('/')[0])-1 for x in line.split()[1:]])
 return np.array(v),{k:np.array(faces,'i') for k,faces in f.items()}
skeleton=json.loads((S/'rigs/default.mhskel').read_text())
weights=json.loads((S/'rigs/default_weights.mhw').read_text())['weights']
bones=skeleton['bones']
@lru_cache(None)
def target(name):
 if name.endswith("averagemuscle-averageweight"):return np.zeros_like(src()[0])
 m=np.loadtxt(S/'targets'/(name+'.target'))
 out=np.zeros_like(src()[0]);out[m[:,0].astype('i')]=m[:,1:4];return out
class Body:
 def __init__(self,idx):
  self.j=idx
  self.height=[1.777,1.762,1.917,1.778,1.794,1.843][idx]
  base=src()[0].copy()
  a=[.06,.035,.56,.025,.02,.04][idx];b=[.015,.026,.03,.055,.015,.03][idx]
  for k,u in [('caucasian',1.-a-b),('african',a),('asian',b)]:base+=target('macrodetails/'+k+'-male-young')*u
  muscle=[.755,.47,.851,.58,.731,.51][idx]
  for u,fac in [('max',muscle),('average',1.-muscle)]:
   key=f'male-young-{u}muscle-averageweight'
   base+=fac*target('macrodetails/universal-'+key)
   base+=fac*.168*target('macrodetails/proportions/'+key+'-idealproportions')
  traits={"head/head-square":[0.4,0.03,0.34,0.13,0.24,0.15],
          "head/head-round":[0.23,0.07,0.13,0.04,0.41,0],
          "head/head-age-incr":[0.32,0.33,0.36,0.51,0.56,0.53],
          "chin/chin-bones-incr":[0.31,0.19,0.34,0.17,0.21,0.4],
          "chin/chin-width-incr":[0.48,0.09,0.31,0.09,0.32,0.18],
          "chin/chin-prominent-incr":[0.14,0.16,0.34,0.07,0.16,0.28],
          "chin/chin-cleft-incr":[0.19,0.1,0.123,0.22,0.41,0.1],
          "nose/nose-hump-incr":[0.02,0.24,0.03,0.35,0.15,0.27],
          "nose/nose-point-width-incr":[0.14,0.015,0.41,0.13,0.31,0.13],
          "nose/nose-scale-horiz-incr":[0.12,0,0.235,0.076,0.19,0.07],
          "nose/nose-point-down":[0.05,0.14,0.11,0.27,0.03,0.17],
          "mouth/mouth-angles-down":[0.03,0.13,0.08,0.19,0.13,0.06],
          "mouth/mouth-laugh-lines-in":[0.68,0.29,0.37,0.43,0.53,0.49],
          "mouth/mouth-scale-horiz-incr":[0.26,0.08,0.2,0.21,0.13,0.25],
          "eyebrows/eyebrows-trans-forward":[0.63,0.41,0.58,0.55,0.54,0.46],
          "eyebrows/eyebrows-trans-down":[0.19,0.24,0.23,0.31,0.19,0.15],
          "eyes/l-eye-bag-incr":[0.38,0.36,0.35,0.42,0.43,0.57],
          "cheek/l-cheek-bones-incr":[0.55,0.39,0.52,0.47,0.48,0.4],
          "cheek/l-cheek-volume-incr":[0.1,0.07,0,0.08,0.28,0.03],
          "eyes/r-eye-bag-incr":[0.38,0.36,0.35,0.42,0.43,0.57],
          "cheek/r-cheek-bones-incr":[0.55,0.39,0.52,0.47,0.48,0.4],
          "cheek/r-cheek-volume-incr":[0.1,0.07,0,0.08,0.28,0.03]}
  for name,v in traits.items():base+=target(name)*v[idx]
  folder='expression/units/caucasian/'
  for s in ['left','right']:
   base+=target(folder+'eyebrows-'+s+'-down')*[.61,.24,.39,.37,.42,.47][idx]
   base+=target(folder+'eye-'+s+'-slit')*[.31,.18,.24,.26,.205,.25][idx]
  base+=target(folder+'mouth-open')*[.814,.045,.036,.184,.124,.186][idx]
  base+=target(folder+'mouth-retraction')*[.56,.04,.056,.127,.2,.221][idx]
  base+=target(folder+'mouth-upward-retraction')*[.18,.04,.03,.15,.06,.23][idx]
  self.f=src()[1]
  bindex=self.f['body'].ravel()
  body=base[:,[0,2,1]]*np.array([1.,-1.,1.])
  self.unit_scale=self.height/np.ptp(body[bindex,2])
  body[:,2]-=body[bindex,2].min()
  self.v=body*self.unit_scale
  self.v[:,:2]-=self.point('root')[:2]
  if idx>=3:
   q=self.v;q[:,0]*=([.97,1.034,.983][idx-3])
   q[:,1]*=([.986,1.015,.98][idx-3])
  for side in ['.L','.R']:
   wrist=self.point('wrist'+side)
   d=unit(wrist-self.point('lowerarm01'+side))
   t=step(-.042,.027,(self.v-wrist)@d)*step(.236,.168,np.linalg.norm(self.v-wrist,axis=1))
   scale=1.-.114*t
   self.v=wrist+(self.v-wrist)*scale[:,None]
  self.head={k:self.point(k) for k in bones};self.tail={k:self.point(k,1) for k in bones}
  self.names=list(bones)
  self.weights=np.zeros((len(self.v),len(self.names)),'f')
  for i,k in enumerate(self.names):
   if k not in weights:continue
   a=np.array(weights[k])
   if a.size:self.weights[a[:,0].astype('i'),i]=a[:,1]
  self.weights/=np.maximum(1.e-7,self.weights.sum(1,keepdims=True))
 def point(self,k,t=0):
  name=bones[k]['tail' if t else 'head']
  return self.v[skeleton['joints'][name]].mean(0)
if __name__=='__main__':
 b=Body(0)
 for k in sorted(bones):
  if k.endswith('.R') or k.startswith(('oris','levator','temporalis','ocul','risor','special','orbicu','toe')):continue
  print(f'{k:<16} {str(bones[k]["parent"]):19}',b.head[k].round(3),b.tail[k].round(3))
 for name in ['body','helper-tights','helper-hair','helper-l-eye','helper-upper-teeth']:
  f=b.f[name];u=np.unique(f);p=b.v[u]
  print(name,f.shape,u.min(),u.max(),p.min(0).round(3),p.max(0).round(3),np.mean(b.weights[u].sum(1)))

