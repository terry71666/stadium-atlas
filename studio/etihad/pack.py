"""Repack the current stadium. Preserve the shipped probes and sculpture LODs unless rebuilt."""
from craft import *
import gzip, hashlib, shutil

site=ROOT.parents[1]/'web'/'etihad'
BD=ROOT/'web-build'
BD.mkdir(exist_ok=True)
raw=(site/'places.js').read_text(encoding='utf-8')
prefix, raw=raw.split('const DATA = ',1)
data,end=json.JSONDecoder().raw_decode(raw)
suffix=raw[end:]
blobs={}
for package in data['packages'].values():
 stream=(site/package['file']).read_bytes()
 if hashlib.sha256(stream).hexdigest()!=package['hash']:
  raise ValueError('Restore the matching package for '+package['file'])
 for name,(start,size) in package['parts'].items():
  blobs[name]=stream[start:start+size]

def get(key):
 base=D/'lod' if key in ('steel','bronzes') else D
 return [np.load(base/(key+'.'+kind+'.npy'),allow_pickle=False) for kind in ('v','i')]

def plane32(x):
 a=np.asarray(x,'i4').ravel();a[1:]=np.diff(a)
 b=(a<<1)^(a>>31)
 return b.view('u1').reshape(-1,4).T.tobytes()
def v8(v):return np.clip(np.rint(v*255),0,255).astype('u1')
def packing():
 from scipy.ndimage import gaussian_filter
 info,inst=json.loads((D/'groups.json').read_text())
 meta=dict(geo={},copies={},occ={})
 def pack(k,src):
  compressed=gzip.compress(src,compresslevel=6,mtime=0)
  blobs[k]=compressed
  print(k,len(compressed)//1024,flush=True)
 for name in ('steel','bronzes'):
  if (D/'lod'/(name+'.v.npy')).is_file():info[name]=None
 for k in info:
  if k=='fibres':continue
  a,tri=get(k)
  n=len(a);Q=8000 if k in ['ball','press','club','locker','tunnel','museum','_race','field'] else 1500 if k=='city' else 3000
  pos=np.rint(a[:,:3]*Q).astype('i')
  norm=np.rint(np.clip(a[:,3:6],-1,1)*127).astype('i1')
  # 24 bytes per vertex in the GPU buffer
  typ=np.rint(a[:,11]).astype('u1')
  col=a[:,6:9].copy()
  cast=np.isin(typ,[16,17,32,35])
  col[cast,1]=.5+.5*col[cast,1];col[cast,0]/=1.37
  cols=v8(col)
  occ=v8(a[:,12]*.8)
  uv=np.where(np.isin(typ,[7,8,9,10,24,36])[:,None],a[:,9:11]*(1.,6144/4464),np.where(cast[:,None],a[:,9:11],0.))
  uv=np.ascontiguousarray(np.clip(np.rint(uv*65535),0,65535).astype('u2'))
  attrib=np.column_stack([norm.view('u1'),typ,cols,occ,uv.view('u1')]).astype('u1')
  payload=b''.join(plane32(pos[:,j].copy()) for j in range(3))+np.diff(attrib,axis=0,prepend=np.zeros((1,12),'u1')).T.tobytes()+plane32(tri.astype('i').ravel())
  meta['geo'][k]=[n,tri.size,Q]
  pack(k,payload)
 for k in inst:
  transforms=np.load(D/(k+'.npy'))
  enc=transforms.astype('f4').view('u1').reshape(len(transforms),44).T
  meta['copies'][k]=len(transforms)
  pack(k,enc.tobytes())

 data['geo']['geo'].update(meta['geo'])
 data['geo']['copies'].update(meta['copies'])

def publish():
 for key,package in data['packages'].items():
  buf=bytearray()
  for name in package['parts']:
   b=blobs[name]
   package['parts'][name]=[len(buf),len(b)]
   buf.extend(b)
  package.update(size=len(buf),hash=hashlib.sha256(buf).hexdigest())
  (BD/package['file']).write_bytes(buf)
 (BD/'places.js').write_text(prefix+"const DATA = "+json.dumps(data,ensure_ascii=False,indent=2)+suffix,encoding='utf-8',newline='\n')
 if '--texture' in sys.argv:
  work=ROOT/'cast2'/'work'
  src=(work if (work/'atlas.png').is_file() else D)/'atlas.png'
  tex=Image.open(src).crop((0,0,6144,4464))
  tex.resize((4096,2976),Image.Resampling.LANCZOS).save(BD/'seats.webp',quality=94,method=5)
 if '--install' in sys.argv:
  names=['places.js']+[p['file'] for p in data['packages'].values()]
  if '--texture' in sys.argv:names.append('seats.webp')
  for name in names:shutil.copyfile(BD/name,site/name)
 print('Output:',BD)

if __name__=='__main__':
 packing()
 publish()
