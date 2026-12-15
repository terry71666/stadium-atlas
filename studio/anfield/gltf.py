import os,struct,json,sys
from pathlib import Path
from camera import *
from scipy.spatial.transform import Rotation
os.chdir(Path(__file__).parent)
G=dict(asset=dict(version='2.0',generator='安菲尔德Anfield'),scene=0,scenes=[dict(nodes=[],name='安菲尔德Anfield')],nodes=[],meshes=[],cameras=[],materials=[],images=[],textures=[dict(source=0)],buffers=[{}],bufferViews=[],accessors=[])
data=bytearray()
def block(b,target=None):
 d=dict(buffer=0,byteOffset=len(data),byteLength=len(b))
 if target:d['target']=target
 data.extend(b)
 data.extend(bytes(-len(data)%4))
 G['bufferViews'].append(d)
 return len(G['bufferViews'])-1
def accessor(m,arr,comp,shape,tar=34962,normalized=False):
 r=dict(bufferView=block(arr.tobytes(),tar),componentType=comp,count=len(arr),type=shape)
 if m:r.update(min=arr.min(axis=0).tolist(),max=arr.max(axis=0).tolist())
 if normalized:r['normalized']=True
 G['accessors'].append(r)
 return len(G['accessors'])-1
def addnode(name,**kw):
 n=len(G['nodes']);G['nodes'].append(dict(name=name,**kw));G['scenes'][0]['nodes'].append(n);return n
G['images'].append(dict(bufferView=block(Path('atlas.png').read_bytes()),mimeType='image/png'))
for i,name in enumerate(['Architectural colours','Signage and kit','Lighting','Glazing','Raised metalwork']):
 pbr=dict(metallicFactor=.12 if i==3 else 0,roughnessFactor=.24 if i==3 else .81)
 if i==4:pbr.update(metallicFactor=.29,roughnessFactor=.354)
 if i==1:pbr['baseColorTexture']=dict(index=0)
 mat=dict(name=name,pbrMetallicRoughness=pbr,doubleSided=True)
 if i==1:mat.update(alphaMode="MASK",alphaCutoff=.47)
 if i==2:mat['emissiveFactor']=[1.,.88,.74]
 G['materials'].append(mat)
convert=np.array([[1,0,0],[0,0,1],[0,-1,0]],'f')
offset=np.array([-65.,-8.,.1])
presets=[]
with np.load('model.npz') as model:
 for key in model.files:
  arr=model[key].reshape(-1,3,12)
  if key=='Plaza':arr=arr[2:];arr=arr[~np.all(arr[:,:,2]<-1.54,axis=1)]
  dif=arr[:,1:,:3]-arr[:,:1,:3]
  normals=np.cross(dif[:,0],dif[:,1]);length=np.linalg.norm(normals,axis=1)
  bad=np.linalg.norm(arr[:,0,3:6],axis=1)<.2
  arr[bad,:,3:6]=(normals[bad]/np.maximum(1.e-16,length[bad,None]))[:,None,:]
  arr=arr[length>1.e-9]
  ids=arr[:,0,-1].astype('i')
  parts=[]
  for style in np.unique(ids):
   j=[0,1,0,2,0,0,3,1,0,0,3,0,4,3,0,2,0,4,0,0,0,0,0,2][style]
   a=arr[ids==style].reshape(-1,12)
   # keep hard edges split while indexing identical attributes
   tagged=a[:,:11].copy().view('V44').ravel()
   _,idx,remap=np.unique(tagged,return_index=True,return_inverse=True)
   a=a[idx]
   pos=a[:,:3]@convert.T
   norm=a[:,3:6]@convert.T
   norm/=np.maximum(.0000001,np.linalg.norm(norm,axis=1,keepdims=True))
   colors=np.clip(a[:,6:9],0.,1.)
   colors=np.where(colors<.04045,colors/12.92,((colors+.055)/1.055)**2.4)
   cols=np.full((len(colors),4),255,'u1');cols[:,:3]=np.round(colors*255).astype('u1')
   attr=dict(POSITION=accessor(True,pos,5126,'VEC3'),NORMAL=accessor(False,norm,5126,'VEC3'),COLOR_0=accessor(False,cols,5121,'VEC4',normalized=True))
   if j==1:attr['TEXCOORD_0']=accessor(False,a[:,9:11],5126,'VEC2')
   ind=accessor(False,remap.astype('<u4').ravel(),5125,'SCALAR',34963)
   parts.append(dict(attributes=attr,indices=ind,material=int(j),mode=4,extras=dict(Style=int(style))))
  name=dict(sir='Sir Kenny Dalglish Stand',road='Anfield Road Stand',kop='The Kop',main='Main Stand').get(key,key)
  addnode(name,mesh=len(G['meshes']),translation=(convert@offset).tolist() if key=='Dressing room' else [0,0,0])
  G['meshes'].append(dict(name=name,primitives=parts))
  print(name,len(arr),len(data)//1000000,flush=True)
from roster import players,kitview
spots=[
 ('Anfield','球场全景',59.1),
 ('Main Stand Entrance','主看台外墙',1.87),
 ('Shankly Gates','香克利大门',6.35),
 ('The Champions Wall','冠军墙',12.84),
 ('Club Crest','更衣室队徽',13.58),
 ('Home Dressing Room','主队更衣室',17.18),
 ('This Is Anfield','通道标牌',24.105),
 ('Players’ Tunnel','球员通道',26.1),
 ('Pitchside','草坪边线',29.784),
 ('Sir Kenny Dalglish Stand','达格利什看台',31.41),
 ('Main Stand','主看台',36.3),
 ('The Dugouts','替补席',38.177),
 ('Anfield Road Stand','安菲尔德路看台',42.55),
 ('View from Anfield Road','安菲尔德路上层',41.986),
 ('The Kop End','Kop 端角球区',46.1),
 ('The Kop','Kop 看台',50.31),
 ('The View from the Kop','Kop 视角',54.14)]
for ix,(name,cn,t) in enumerate(spots+[(full,f"{num} 号  {zh}",j) for j,(locker,num,full,zh) in enumerate(players)]):
 kit=ix>=len(spots)
 if kit:
  eye,target,fov=kitview(t)
  i=2;eye=np.array(eye);target=np.array(target);roll=0.
 else:i,eye,target,fov,roll,ex=camera(t)
 if ix==0:eye=np.array([-56.,-133.,184.]);target=np.array([0.,0.,13.]);fov=76;roll=0.
 if ix==13:eye=np.array([18.,80.4,21.32]);target=np.array([-1.,-49.,4.]);fov=68.
 if i in (1,2):eye+=offset;target+=offset
 rot=Rotation.from_matrix(convert@view(eye,target,roll)[:3,:3].T).as_quat()
 p=(convert@eye).tolist();q=(convert@target).tolist()
 addnode(name+' / View',camera=len(G['cameras']),translation=p,rotation=rot.tolist())
 G['cameras'].append(dict(name=name,type='perspective',perspective=dict(yfov=radians(fov),aspectRatio=9/16,znear=.028,zfar=1200)))
 presets.append(dict(name=name,cn=cn,p=p,q=q,fov=fov,kit=kit,room=i in (1,2),idx=int(i)))
Path('presets.json').write_text(json.dumps(presets,ensure_ascii=False),encoding='utf8')
G['buffers'][0]['byteLength']=len(data)
j=json.dumps(G,separators=(',',':'),ensure_ascii=False).encode()
j+=b' '*(-len(j)%4)
with open('anfield.glb','wb') as file:
 file.write(struct.pack('<4s4I',b'glTF',2,28+len(j)+len(data),len(j),0x4e4f534a))
 file.write(j)
 file.write(struct.pack('<I4s',len(data),b'BIN\x00'))
 file.write(data)

