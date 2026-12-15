from pathlib import Path
import struct,numpy as np,json,gzip,time
root=Path(__file__).resolve().parent
studio=root;dest=root/'web-build';dest.mkdir(exist_ok=True)
f=np.load(studio/'model.npz')
sizes={}
def push(v):
 buf.extend(v.tobytes(order='C'))
 while len(buf)%4:buf.append(0)
def diff(u):return np.diff(u,axis=0,prepend=np.zeros_like(u[:1]))
def codec(v):
 a=diff(np.rint(v*10000).astype('<i4')).T.copy().view('u1').reshape(3,-1,4)
 return a.transpose(2,0,1)
def pack(name,keys):
 global buf
 buf=bytearray()
 metadata=[];total=0
 for key in keys:
  a=f[key].reshape(-1,3,12)
  if key=='Plaza':a=a[2:];a=a[~np.all(a[:,:,2]<-1.54,axis=1)]
  inst=None
  if key in ('main seats','road seats','sir seats','kop seats'):
   v=a.reshape(-1,90,12)
   inst=(v[:,0,:3].copy(),v[:,12,6:9].copy())
   a=a[:30].copy();a[:,:,:3]-=inst[0][0];a[:,:,6:9]/=inst[1][0]
  length=np.linalg.norm(np.cross(a[:,1,:3]-a[:,0,:3],a[:,2,:3]-a[:,0,:3]),axis=1)
  a=a[length>1.e-9]
  ids=a[:,0,-1].astype('i')
  for mode in sorted(set(ids)):
   t=a[ids==mode].reshape(-1,12)
   # Order vertices by first use to preserve locality for the index stream.
   sig=t[:,:11].copy().view('V44').ravel()
   _,idx,inv=np.unique(sig,return_index=True,return_inverse=True)
   order=np.argsort(idx);x=t[idx[order]]
   indices=np.argsort(order)[inv.ravel()].astype('<u4')
   uv=mode in [1,7]
   metadata.append([key,int(mode),len(x),len(indices),len(inst[0]) if inst else 0])
   total+=(len(inst[0]) if inst else 1)*len(indices)//3
   push(codec(x[:,:3]))
   push(np.rint(np.clip(x[:,3:6],-1.,1.)*127).astype('i1').T)
   push(np.rint(np.clip(x[:,6:9],0.,1.)*255).astype('u1').T)
   if uv:
    assert x[:,9:11].min()>=0 and x[:,9:11].max()<=1
    push(np.rint(x[:,9:11]*65535).astype('<u2').T)
   push(diff(indices).view('u1').reshape(-1,4).T)
   if inst:
    push(codec(inst[0]))
    push(np.rint(np.clip(inst[1],0.,1.)*255).astype('u1').T)
  del a
 h=json.dumps(metadata,separators=(',',':')).encode()
 h+=b' '*(-len(h)%4)
 raw=struct.pack('<I',len(h))+h+buf
 data=gzip.compress(raw,compresslevel=7,mtime=0)
 print(name,len(data),len(raw),total,flush=True)
 (dest/(name+'.gz')).write_bytes(data)
 sizes[name]=len(data)
pack('stands',[f.files[i] for i in [0,2,3,4,5,6,7,8,9,10,11,14]])
pack('inside',[f.files[i] for i in [15]])
pack('entrance',[f.files[i] for i in [16,17,18,19]])
pack('streets',[f.files[i] for i in [20,21]])
pack('touchline',[f.files[i] for i in [1,12,13]])
(dest/'sizes.json').write_text(json.dumps(sizes))

# Optional texture regeneration and installation into the local website.
import sys, shutil
if '--texture' in sys.argv:
 from PIL import Image
 atlas=Image.open(studio/'atlas.png')
 for name,side in [('texture.webp',4096),('texture-mobile.webp',3072)]:
  atlas.resize((side,side),Image.Resampling.LANCZOS).save(dest/name,quality=92,method=5)
if '--install' in sys.argv:
 site=root.parents[1]/'web'/'anfield'
 names=[name+'.gz' for name in sizes]
 if '--texture' in sys.argv:names+=['texture.webp','texture-mobile.webp']
 for name in names:shutil.copyfile(dest/name,site/name)
