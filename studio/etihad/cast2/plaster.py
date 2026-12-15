from form import *
def frame(a,b):
 a=unit(a);c=unit(np.cross(a,b))
 return np.stack([a,np.cross(c,a),c],axis=1)
def swing(a,b):
 a=unit(a);b=unit(b);c=np.cross(a,b);d=np.dot(a,b)
 if d<-.99999:return R(np.cross(a,X if abs(a[0])<.9 else Z),180)
 if np.linalg.norm(c)<1.e-8:return np.eye(3)
 return R(c,np.arccos(np.clip(d,-1,1))*180/pi)
def qmul(a,b):
 return np.c_[np.cross(a[:,:3],b[:,:3])+a[:,:3]*b[:,3:]+a[:,3:]*b[:,:3],(a[:,3]*b[:,3]-np.einsum('ij,ij->i',a[:,:3],b[:,:3]))]
def dual(q,t):
 return qmul(np.c_[t,t[:,0]*0],q)*.5
def quat_rot(q,v):
 return v+2*np.cross(q[:,:3],np.cross(q[:,:3],v)+v*q[:,3:])
def dual_blend(points,weights,qs,ds):
 chief=qs[weights.argmax(1)]
 i,j=np.nonzero(weights)
 a=weights[i,j]*np.where((chief[i]*qs[j]).sum(1)<0,-1,1)
 W=sparse.csr_matrix((a,(i,j)),shape=weights.shape)
 q=W@qs;dn=np.maximum(1e-9,np.linalg.norm(q,axis=1,keepdims=True))
 q/=dn;d=(W@ds)/dn
 trans=2*qmul(d,q*np.array([-1,-1,-1,1]))[:,:3]
 return quat_rot(q,points)+trans
class Pose:
 def __init__(self,b):
  self.b=b;self.j=b.j
  self.abs={};self.local={};self.m={};self.t={};self.h={};self.end={}
  self.setting()
  for key in bones:self.rigid(key)
  self.q=Rotation.from_matrix(np.stack([self.m[k] for k in b.names])).as_quat()
  self.d=dual(self.q,np.stack([self.t[k] for k in b.names]))
  self.v=self.apply(b.v,b.weights)
 def apply(self,points,weights):return dual_blend(points,weights,self.q,self.d)
 def direct(self,key,points):return points@self.m[key].T+self.t[key]
 def rigid(self,key):
  if key not in self.m:
   b=self.b;pa=bones[key]['parent']
   if pa==None:p=b.head[key].copy();M=np.eye(3)
   else:self.rigid(pa);M=self.m[pa];p=self.direct(pa,b.head[key])
   A=self.abs.get(key,M@self.local.get(key,np.eye(3)))
   self.m[key]=A;self.t[key]=p-A@b.head[key];self.h[key]=p;self.end[key]=self.direct(key,b.tail[key])
 def setting(self):
  b=self.b;st=self.j
  select=lambda *a:a[st]
  # Absolute chest / head rotations, with twist distributed down the trunk
  hip=select((3,2,7),(-5,-5,-41),(1,2,-8),(3,-7,12),(4,-5,7),(-5,7,-14))
  ch=select((7,4,-6),(2,7,-42),(2,1,-16),(8,-11,16),(10,0,-6),(4,13,-12))
  head=select((-7,-6,-4),(3,2,-5),(6,-1,-14),(2,-2,3),(1,1,-2),(1,3,-6))
  self.abs['root']=rot(*hip)
  for i,n in enumerate(['spine05','spine04','spine03','spine02','spine01']):
   self.abs[n]=rot(*np.average([hip,ch],axis=0,weights=(4-i,i+1)))
  for i,n in enumerate(['neck01','neck02','neck03','head']):
   self.abs[n]=rot(*np.average([ch,head],axis=0,weights=(3-i,i+1)))
  arms=select(
   # right arm high with clenched hand; opposite arm trails
   (([-.18,-.84,.69],[.27,.021,.931],1.0,28,28),([.394,.08,-.782],[.526,-.357,-.781],.194,-4,1)),
   (([-.648,.189,-.85],[-.43,-.737,-.613],.60,2,0),([.73,.22,-.69],[.24,-.239,-.967],.28,12,3)),
   (([-.93,-.013,-.115],[-.89,-.357,.113],1.01,52,0),([.954,-.059,-.114],[.92,-.384,.197],1.01,-55,0)),
   (([-.99,.03,-.198],[-.986,-.035,.153],.14,-33,2),([.712,-.16,-.76],[.86,.05,-.71],.38,-9,2)),
   (([-.801,-.143,-.596],[-.811,-.279,-.423],.14,-32,2),([.402,.27,-.88],[.18,-.34,-.889],.267,6,1)),
   (([-.981,-.17,-.61],[-.913,.18,.26],.24,21,5),([.93,.053,-.305],[.944,-.16,.136],.761,8,2))
  )
  legs=select(
    (([.061,-.059,-1],[.19,.279,-.956],(4,2,-6)),([.151,-.754,-.654],[-.28,.822,-.546],(65,3,11))),
    (([.577,.24,-1.02],[.397,.347,-1.14],(-1,-1,-60)),([-.629,-.785,-.384],[.385,.138,-.938],(7,0,-53))),
    (([.15,.22,-1],[.212,.535,-1],(16.4,3,-7)),([-.18,-.384,-1],[-.117,-.212,-1],(0,-1,-11))),
    (([.13,-.16,-1],[.36,-.21,-1],(0,-1,-17)),([.486,-.575,-.76],[-.10,.87,-.55],(56,1,4))),
    (([.065,-.151,-1],[.16,.314,-1],(4,1,1)),([.034,-.879,-.59],[-.073,.86,-.61],(66,-4,9))),
    (([-.301,.37,-1],[-.089,.411,-1],(17.15,-1,-5)),([.113,-.475,-1],[-.304,-.069,-1],(0,3,3)))
  )
  for z,side in enumerate(['.R','.L']):
   sign=-1 if z==0 else 1
   # elbow plane, forearm, wrist and finger segments
   a,c,grip,roll,lift=arms[z];a=unit(np.array(a));c=unit(np.array(c))
   v=b.head['upperarm01'+side];el=b.head['lowerarm01'+side];wr=b.head['wrist'+side]
   ua=unit(el-v);la=unit(wr-el)
   sh=rot(*ch)@R(Y,-sign*lift)
   self.abs['shoulder01'+side]=sh;self.abs['clavicle'+side]=sh
   # lift the deltoid and rotate the crease of the elbow
   Aa=swing(sh@ua,a)@sh
   Aa=R(a,select((42,4),(-4,3),(11,-14),(5,8),(3,9),(16,-17))[z])@Aa
   Bb=swing(Aa@la,c)@Aa
   for l in ['upperarm01','upperarm02']:self.abs[l+side]=Aa
   for l,coef in [('lowerarm01',.31),('lowerarm02',.86)]:self.abs[l+side]=R(c,roll*coef)@Bb
   hd=b.head['finger3-1'+side]-wr
   w=R(c,roll)@Bb
   w=swing(w@hd,c)@w
   # guide fingertips toward the palm
   plane=b.head['finger5-1'+side]-b.head['finger2-1'+side]
   inner=unit(np.cross(hd,plane))
   if inner[0]*sign>0:inner=-inner
   bend=unit(np.cross(hd,inner))
   self.abs['wrist'+side]=w
   for finger in range(2,6):
    amt=grip*(.924+.039*(finger-2))
    for j,t in enumerate([62,77,46]):
     self.local[f'finger{finger}-{j+1}'+side]=R(bend,t*amt-((7-j*4) if finger==2 and grip<.71 else 0))
   # Flex the thumb across the middle and ring fingers during a full grip
   Tm=w
   dirs=[(.42,.82,-.24),(.761,.508,.307),(.49,.011,.94)]
   for j,(u1,v1,w1) in enumerate(dirs):
    name=f'finger1-{j+1}'+side
    d0=b.tail[name]-b.head[name]
    natural=unit(w@d0)
    curl=unit(w@(u1*unit(hd)+v1*inner+w1*unit(plane)))
    aim=natural*(1-grip)+grip*curl
    Tm=swing(Tm@d0,aim)@Tm
    self.abs[name]=Tm
   # knee and ankle
   knee=b.head['lowerleg01'+side];ank=b.head['foot'+side]
   u,l,foot=legs[z];tor=R(Z,foot[2]*.63)
   A=tor@(knee-b.head['upperleg01'+side]);B=tor@(ank-knee)
   for name,start,end in [('upperleg',A,u),('lowerleg',B,l)]:
    M=swing(start,np.array(end))@tor
    for part in ['01','02']:self.abs[name+part+side]=M
   self.abs['foot'+side]=rot(*foot)
  self.legs=legs
if __name__=='__main__':
 for i in range(6):
  q=Pose(Body(i));eye=q.end['head']
  print(i,'head',eye.round(2),'wrists',q.h['wrist.R'].round(2),q.h['wrist.L'].round(2),'ankles',q.h['foot.R'].round(2),q.h['foot.L'].round(2))

