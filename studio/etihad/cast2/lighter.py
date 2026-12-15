from form import *
from scipy.spatial import cKDTree
import fast_simplification as qs
newbuild=D/'lod'
newbuild.mkdir(exist_ok=True)
def source(k):
 return [np.load(work/f'{k}.{e}.npy') for e in ('v','i')]
def trimmed(a,f):
 ids,idx=np.unique(f.ravel(),return_inverse=True)
 return np.ascontiguousarray(a[ids]),np.ascontiguousarray(idx.astype('i').reshape(-1,3))
def low(a,f,target):
 if len(f)<=target:return a,f
 p,l=qs.simplify(a[:,:3].astype('d'),f.astype('i'),target_count=target,agg=6.37)
 # Nearest smoothly weighted attributes. Preserve creases by using the dominant normal.
 dist,idx=cKDTree(a[:,:3]).query(p,k=3,workers=4)
 keep=a[idx[:,0]].copy()
 n=a[idx,3:6]
 w=1./(np.maximum(dist,.00007)**1.9)
 w*=np.maximum(.004,np.einsum('ikj,ij->ik',n,keep[:,3:6]))**2
 w=w/np.maximum(1.e-8,w.sum(1,keepdims=True))
 keep=np.einsum('ik,ikj->ij',w,a[idx]).astype('f')
 keep[:,:3]=p;keep[:,3:6]=unit(keep[:,3:6]);keep[:,11]=np.round(keep[:,11])
 return keep,l.astype('i')
def lighter(k):
 t0=time.time();a,f=source(k);ty=a[f[:,0],11].astype('i')
 items=[]
 for m in np.unique(ty):
  y,h=trimmed(a,f[ty==m])
  count=len(h)
  if m==32:
   # Every welded tile keeps its own surface normal, thickness is a highlight on the web.
   assert len(y)%12==0
   y=y.reshape(-1,12,13)[:,8:12].copy()
   center=y[:,:,:3].mean(1,keepdims=True)
   y[:,:,:3]=center+(y[:,:,:3]-center)*1.071
   h=(np.arange(len(y),dtype='i')[:,None,None]*4+np.array([[0,1,2],[2,3,0]],'i')[None]).reshape(-1,3)
   y=y.reshape(-1,13)
  elif m in [16,17,35]:
   y,h=low(y,h,{16:114000,17:76100,35:24150}[m])
  elif m in [33,37]:
   plane=(np.min(y[h,5],1)>.999)&(np.max(y[h,2],1)-np.min(y[h,2],1)<.0001)
   tri=h[plane];keep=h[~plane]
   # Only reduce the dense planar contact bake. Preserve bolts and rim.
   weld=y[tri,12].mean(1)
   if len(tri)>6000:
    z=y[tri,2].mean(1)
    key,cnt=np.unique(np.round(z,3),return_counts=True)
    selected=np.isin(np.round(z,3),key[cnt>4000])
    keep=np.concatenate([keep,tri[~selected]])
    x0,h0=trimmed(y,keep)
    x1,h1=trimmed(y,tri[selected]);x1,h1=low(x1,h1,7810 if m==33 else 5540)
    y=np.r_[x0,x1];h=np.r_[h0,h1+len(x0)]
  print(k,m,count,'=>',len(h),flush=True)
  items.append((y,h))
 v=[];ind=[];n=0
 for y,h in items:
  v.append(y);ind.append(h+n);n+=len(y)
 a=np.concatenate(v).astype('f');f=np.concatenate(ind).astype('u4')
 assert np.isfinite(a).all() and f.max()<len(a)
 print(k,len(a),len(f),round(time.time()-t0,2),flush=True)
 np.save(newbuild/(k+'.v.npy'),a);np.save(newbuild/(k+'.i.npy'),f)
def web_lod():
 for k in ['steel','bronzes']:lighter(k)
if __name__=='__main__':web_lod()
