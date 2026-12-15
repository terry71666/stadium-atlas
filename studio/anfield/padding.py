from scipy.interpolate import CubicSpline
def pillow(rows,shade):
 # smooth bicubic interpolation of the hand-set cross sections
 points=np.array(rows,dtype='f')
 n,m=points.shape[:2]
 lines=CubicSpline(np.arange(n),points,axis=0)(np.linspace(0,n-1,(n-1)*softness+1))
 loop=np.concatenate([lines,lines[:,0:1]],axis=1)
 p=CubicSpline(np.arange(m+1),loop,axis=1,bc_type='periodic')(np.linspace(0,m,m*softness,endpoint=False))
 # Store canonical coordinates and a different tangent normal at every corner
 p=np.stack((-p[:,:,1],p[:,:,0],p[:,:,2]),axis=-1)
 N=np.cross(np.roll(p,-1,axis=1)-np.roll(p,1,axis=1),np.gradient(p,axis=0))
 N/=np.maximum(np.linalg.norm(N,axis=2,keepdims=True),.000001)
 buf=np.zeros((p.shape[0],p.shape[1],12),'f')
 buf[:,:,:3]=p;buf[:,:,3:6]=N;buf[:,:,6:9]=C(shade);buf[:,:,11]=18
 a=buf[:-1];b=np.roll(a,-1,axis=1);d=buf[1:];c=np.roll(d,-1,axis=1)
 mesh.frombytes(np.stack([a,b,c,a,c,d],axis=2).astype('f').tobytes())
def stitch_path(coords,r,c):
 for j,(a,b) in enumerate(zip(coords,coords[1:])):
  pipe(a,b,r,c,4,18)
def tuft(start,end,across,squish):
 for j in range(17):
  a=j/17
  def v(t):return (start[0]*(1.-t)+end[0]*t+across*.002,start[1]*(1.-t)+end[1]*t-.002-squish*.0004,start[2]*(1.-t)+end[2]*t)
  pipe(v(a),v(a+.034),.00086,'d14b52',3,18)

