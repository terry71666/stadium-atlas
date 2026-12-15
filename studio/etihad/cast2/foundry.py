"""Directional short-distance occlusion and a surface wear mask in the undeployed sculpture."""
from surface import *
from visibility import scene,deps,C,ThreadPoolExecutor,subprocess
from scipy.spatial import cKDTree
import os
@lru_cache(None)
def driver():
 lib=work/'patina.dll'
 if not lib.exists() or lib.stat().st_mtime<(K/'patina.c').stat().st_mtime:
  os.environ['ZIG_GLOBAL_CACHE_DIR']=str(ROOT/'cache/zigcache')
  os.environ['ZIG_LOCAL_CACHE_DIR']=str(ROOT/'cache/ziglocal')
  subprocess.run([str(deps/'ziglang/zig.exe'),'cc','-O3','-ffast-math','-shared',str(K/'patina.c'),'-o',str(lib)],check=True)
 lib=C.CDLL(str(lib));fn=lib.patinate
 fn.argtypes=[C.c_void_p]*5+[C.c_int,C.c_int,C.c_void_p,C.c_int,C.c_void_p]
 fn.restype=None
 return lib,fn
def cast_ao(p,f,n,count=96,sampler=None):
 lib,fn=driver()
 floor=np.array([[-3,-3,-.0005],[3,-3,-.0005],[3,3,-.0005],[-3,3,-.0005]],'f')[itri.flatten()]
 root,dev,dll=scene(np.concatenate([p[f.ravel()],floor]))
 if sampler is not None:p=sampler
 p=np.ascontiguousarray(p,'f');n=np.ascontiguousarray(unit(n),'f')
 j=np.arange(count);v=(j+.5)*2/count-1;r=np.sqrt(1-v*v)
 ray=np.array([r*np.cos(j*2.39996323),r*np.sin(j*2.39996323),v]).T
 dirs=np.ascontiguousarray(ray@Rotation.random(64,random_state=1894).as_matrix(),'f')
 lamps=np.ascontiguousarray(unit(np.array([[-.97,-.73,1.12],[.91,.58,.86]])),'f')
 out=np.empty((len(p),3),'f')
 def solve(i):fn(root,dll.rtcIntersect1,p.ctypes.data,n.ctypes.data,out.ctypes.data,i,min(i+1536,len(p)),dirs.ctypes.data,count,lamps.ctypes.data)
 with ThreadPoolExecutor(max_workers=11) as pool:list(pool.map(solve,range(0,len(p),1536)))
 dll.rtcReleaseScene(root);dll.rtcReleaseDevice(dev)
 assert np.isfinite(out).all()
 return out
def adjacency(f,N):
 src=f.ravel();dst=np.roll(f,-1,axis=1).ravel()
 A=sparse.csr_matrix((np.ones(len(src),'f'),(src,dst)),shape=(N,N))
 A=A+A.T
 return (sparse.diags(1/np.maximum(1,A.dot(np.ones(N,'f'))))@A).tocsr()
def relief(p,f,n,A):
 # Convex edges are polished, recesses carry the dark patina.
 w=A@p;dn=A@n
 l=A@np.einsum('ij,ij->i',p,p)-np.einsum('ij,ij->i',w,w)
 h=np.clip(np.einsum('ij,ij->i',p-w,n)/np.sqrt(np.maximum(.00000055,l)),-.34,.38)
 q=np.sign(h)*np.clip(1-np.einsum('ij,ij->i',n,dn),0,.4)
 hh=.9*h+.27*q
 for _ in range(2):hh=.5*hh+.5*(A@hh)
 return np.clip(hh*4.,-.8,1)
def ao(j,count=96):
 t=time.time()
 data=raw(j);p,n,f=[data[s] for s in ['p','n','f']]
 a=cast_ao(p,f,n,count)
 A=adjacency(f,len(p))
 a=.60*a+.40*(A@a)
 a=.76*a+.24*(A@a)
 w=relief(p,f,n,A)
 print('AO',j,len(p),np.quantile(a[:,0],[.05,.5,.95]).round(2),round(time.time()-t,2),flush=True)
 np.savez(work/f'figure{j}.npz',**data,light=a,wear=w)
def figure(j):return dict(np.load(work/f'figure{j}.npz',allow_pickle=False))
if __name__=='__main__':
 ids=[int(i) for i in sys.argv[1].split(',')] if len(sys.argv)>1 else range(6)
 for i in ids:ao(i,128 if len(sys.argv)<3 else int(sys.argv[2]))
