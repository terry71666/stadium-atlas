from craft import *
from scipy.spatial import ConvexHull
def build():
 use('ball')
 phi=(1+sqrt(5))/2
 verts=unit(np.array([np.roll([0.,a,b*phi],k)for k in range(3)for a in (-1,1) for b in (-1,1)]))
 # orient one panel at the hero position
 vertices=verts@axis(Y,.36).T@turn(.234).T
 hull=ConvexHull(vertices)
 inter=lambda u,v:unit(2*u+v)
 polys=[]
 for i in range(12):
  u=vertices[i];near=vertices[np.argsort(np.linalg.norm(u-vertices,axis=1))[1:6]]
  v=unit(near[0]-u*(near[0]@u));w=np.cross(u,v);near=near[np.argsort(np.arctan2(near@v,near@w))]
  loop=[inter(u,x)for x in near]
  polys.append((u,np.array(loop)))
 for tri in hull.simplices:
  a,b,c=vertices[tri];loop=np.array([inter(a,b),inter(b,a),inter(b,c),inter(c,b),inter(c,a),inter(a,c)])
  polys.append((unit(a+b+c),loop))
 p=V(0,0,.1086)
 orb(p,.10814,'142738',RUBBER,48,28)
 brightest=max(np.array([u[0] if len(poly)==6 else -1 for u,poly in polys]))
 for k,(u,poly) in enumerate(polys):
  main=abs(u[0]-brightest)<1e-6
  hue=('15335c' if k%3!=1 else '2581bb') if len(poly)==5 else 'fffef7'
  uv=unit(Y-u*u[1]);vv=unit(np.cross(u,uv))
  for a,b in zip(poly,np.roll(poly,1,axis=0)):
   t=np.linspace(0,1,7);r=np.array([.0001,.236,.43,.611,.818,.897,.958,.976,.984])
   q=(a+(b-a)*t[:,None])[None,:,:];N=unit(u+(q-u)*r[:,None,None]);f=1-(r>.97)*.0034-(r>.98)*.005
   P=p+.11*N*f[:,None,None]
   grid(P,hue,SEAT,N=N)
   if len(poly)==5:
    grid(P[5:7]+N[5:7]*.00012,'85dfff',METAL,N=N[5:7])
   elif not main and k%2==0:grid(P[3:4+1]+N[3:5]*.000124,'e5eff4',SEAT,N=N[3:5])
  if main:
   v,t=np.meshgrid(np.linspace(-.221,.221,15),np.linspace(-.221,.221,15),indexing='ij')
   N=unit(u+t[:,:,None]*uv+v[:,:,None]*vv)
   grid(p+N*.11034,W,INKED,tex='crest',N=N)
 # close-focus turf fibres. Two slanted triangles per cluster, broad blade at the root
 use('fibres')
 rng=np.random.default_rng(9320)
 for center,radius,count in [(O,1.35,61000),(V(34,-52.5,0),3.5,42000)]:
  ang=rng.uniform(0,T,count);l=rng.uniform(0,radius,count)**1.17
  ps=np.stack((l*np.cos(ang),l*np.sin(ang),np.full(count,-.0018)),1)
  angle=rng.uniform(0,T,count);width=rng.uniform(.00065,.0021,(count,1))
  leans=np.stack([np.cos(angle),np.sin(angle),np.zeros(count)],1)
  wid=np.stack([np.sin(angle),-np.cos(angle),np.zeros(count)],1)*width
  tips=ps+Z*rng.uniform(.005,.017,(count,1))+leans*rng.uniform(.003,.018,(count,1))
  x=ps[:,0];y=ps[:,1]
  if center[0]==0:white=(np.abs(y)<.057)|(x*x+y*y<.0225)
  else:white=((np.abs(x)<.055)&(y>=0))|((abs(y)<.055)&(x<0))|((abs(np.sqrt(x*x+y*y)-1)<.058)&(y>0)&(x<0))
  hues=np.where(white[:,None],rgb('ebf0e8'),rgb('4a902d'))*rng.uniform(.69,1.268,(count,1))
  P=np.stack([ps+wid,ps-wid,tips],1)+center;idx=np.arange(count*3,dtype='u4').reshape(-1,3)
  normals=np.repeat(unit(Z+leans*.69),3,axis=0)
  mesh(P,idx,np.repeat(np.clip(hues,0,1),3,axis=0),31,normals,oc=np.tile([.71,.71,1.148],count))

