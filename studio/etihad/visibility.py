from craft import *
import ctypes as C, subprocess,os,sys,time
from concurrent.futures import ThreadPoolExecutor
from scipy.spatial.transform import Rotation
from scipy.ndimage import gaussian_filter
import embreex
deps=Path(embreex.__file__).resolve().parent.parent
def scene(a):
 lib=(deps/'embreex.libs').resolve()
 dll=C.CDLL(str(lib/'embree4.dll'))
 defs={'rtcNewDevice':('p','p'),'rtcNewScene':('p','p'),'rtcNewGeometry':('p','pi'),
 'rtcSetNewGeometryBuffer':('p','piiiss'),'rtcCommitGeometry':('-','p'),
 'rtcAttachGeometry':('i','pp'),'rtcReleaseGeometry':('-','p'),'rtcGetDeviceError':('i','p'),
 'rtcCommitScene':('-','p'),'rtcReleaseScene':('-','p'),'rtcReleaseDevice':('-','p')}
 types={'p':C.c_void_p,'s':C.c_size_t,'i':C.c_uint,'-':None}
 for name,(res,arg) in defs.items():
  f=getattr(dll,name);f.restype=types[res];f.argtypes=[types[x] for x in arg]
 dev=dll.rtcNewDevice(None)
 root=dll.rtcNewScene(dev);g=dll.rtcNewGeometry(dev,0)
 def err():
  assert dll.rtcGetDeviceError(dev)==0,'geometry'
 err()
 def put(arr,index,fmt):
  v=dll.rtcSetNewGeometryBuffer(g,index,0,fmt,12,len(arr));err()
  C.memmove(v,arr.ctypes.data,arr.nbytes)
 put(np.ascontiguousarray(a[:,:3],'f4'),1,0x9003)
 put(np.arange(len(a),dtype='u4').reshape(-1,3),0,0x5003)
 dll.rtcCommitGeometry(g);err();dll.rtcAttachGeometry(root,g);dll.rtcReleaseGeometry(g);dll.rtcCommitScene(root);err()
 return root,dev,dll

defs=[('locker',[-5,-5,0],[5,5,3.55],.058,.9),('press',[-7.3,-7.4,0],[7.3,7.41,4],.096,1.31),('museum',[-6.5,-6.3,0],[6.5,4.61,4.87],.075,.92),('club',[-58,1,0],[-49,12,3.92],.084,1.1)]
def bake(zone,lo,hi,step,radius,count=56):
 t=time.time();a=np.load(D/(zone+'.v.npy'));faces=np.load(D/(zone+'.i.npy'))
 faces=faces[~np.isin(a[faces[:,0],11],[7,8,9,24])]
 tri=a[faces.flatten(),:3]
 root,dev,dll=scene(tri)
 lib=C.CDLL(str(D/'visibility.dll'));fn=lib.ao;fn.argtypes=[C.c_void_p]*4+[C.c_int,C.c_int,C.c_void_p,C.c_int,C.c_float];fn.restype=None
 lo=np.array(lo);hi=np.array(hi);res=np.ceil((hi-lo)/step).astype(int);size=int(np.prod(res))
 pts=np.ascontiguousarray((np.indices(res[::-1],dtype='f4').reshape(3,-1).T[:,::-1]+.5)/res*(hi-lo)+lo,'f')
 j=np.arange(count);v=(j+.5)*2/count-1;r=np.sqrt(1-v*v)
 ray=np.array([r*np.cos(j*2.39996323),r*np.sin(j*2.39996323),v]).T
 dirs=np.ascontiguousarray(ray@Rotation.random(64,random_state=1894).as_matrix(),'f')
 out=np.empty((size,6),'f')
 def solve(i):fn(root,dll.rtcIntersect1,pts.ctypes.data,out.ctypes.data,i,min(i+1400,size),dirs.ctypes.data,count,radius)
 print(zone,size,'x',count,flush=True)
 with ThreadPoolExecutor(max_workers=10) as pool:list(pool.map(solve,range(0,size,1400)))
 dll.rtcReleaseScene(root);dll.rtcReleaseDevice(dev)
 assert np.isfinite(out).all()
 vol=out.reshape((*res[::-1],6))
 vol=gaussian_filter(vol,(.56,.56,.56,0))
 vis=np.rint(np.clip(np.concatenate([vol[:,:,:,::2],vol[:,:,:,1::2]],0),0,1)*255).astype('u1')
 np.save(D/f'ao-{zone}',vis)
 print(zone,round(time.time()-t,2),round(float(vol.mean()),3),flush=True)
if __name__=='__main__':
 dll=D/'visibility.dll'
 if not dll.exists() or dll.stat().st_mtime<Path('visibility.c').stat().st_mtime:
  os.environ['ZIG_GLOBAL_CACHE_DIR']=str(ROOT/'cache/zigcache')
  os.environ['ZIG_LOCAL_CACHE_DIR']=str(ROOT/'cache/ziglocal')
  subprocess.run([str(deps/'ziglang/zig.exe'),'cc','-O3','-ffast-math','-shared','visibility.c','-o',str(dll)],check=True)
 (D/'volumes.json').write_text(json.dumps({k:[lo,hi,step] for k,lo,hi,step,r in defs}))
 for a in defs:
  if len(sys.argv)<2 or a[0] in sys.argv:bake(*a)

