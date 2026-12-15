"""Lay strips of rolled steel along the contours and do the individual chamfers before assembly."""
from foundry import *
def rows(data,f,U):
 # Collect line segments along interpolated isolines in a scalar field
 if not len(f):return
 nf=len(data)
 field=U[f];lo=np.floor(field.min(1)).astype('i')+1;hi=np.floor(field.max(1)).astype('i')
 count=np.maximum(0,hi+1-lo)
 # Potential discontinuities on a material boundary
 count[count>16]=0
 ind=np.repeat(np.arange(len(f)),count)
 if len(ind)==0:return
 height=np.arange(len(ind))-np.repeat(np.cumsum(count)-count-lo,count)
 q=f[ind];d=field[ind]<height[:,None]
 mask=d!=np.roll(d,-1,axis=1)
 keep=mask.sum(axis=1)==2;mask=mask[keep];q=q[keep];height=height[keep]
 r,c=np.nonzero(mask);a=q[r,c];b=q[r,(c+1)%3]
 order=np.stack([np.minimum(a,b),np.maximum(a,b)],1)
 h=np.repeat(height,2)
 code=order[:,0].astype('int64')+order[:,1].astype('int64')*nf+h*nf*nf
 uniq,idx,inv=np.unique(code,return_index=True,return_inverse=True)
 a,b,h=a[idx],b[idx],h[idx]
 t=((h-U[a])/np.where(U[b]!=U[a],U[b]-U[a],1.))[:,None].astype('f')
 P=data[a]*(1-t)+data[b]*t
 # Order samples on open curves first. Each manifold edge has at most two neighbours.
 m=len(uniq)
 edges=inv.reshape(-1,2)
 adj=[[] for _ in range(m)]
 for i,j in edges.tolist():adj[i].append(j);adj[j].append(i)
 visited=bytearray(m)
 for first in [i for i,x in enumerate(adj) if len(x)==1]+list(range(m)):
  if visited[first]:continue
  a=first;prev=-1;path=[]
  while not visited[a]:
   path.append(a);visited[a]=1
   nb=adj[a];b=nb[0] if nb[0]!=prev else nb[1] if len(nb)>1 else -1
   if b<0:break
   prev,a=a,b
  if a==first and len(path)>2:path.append(a)
  if len(path)>1:yield P[path]
def centres(data,f,u,across,high,rng,profile):
 # resample the arc length, preserve all fields including the lighting and alloy variation
 result=[]
 for P in rows(data,f,np.asarray(u,'f')/high+float(rng.random())):
  d=np.linalg.norm(np.diff(P[:,:3],axis=0),axis=1)
  run=np.r_[0.,np.cumsum(d)];length=run[-1]
  if length<.43*across:continue
  n=max(1,int(round(length/across)))
  width=length/n
  phase=rng.uniform(.022,.973) if np.linalg.norm(P[0,:3]-P[-1,:3])<.0005 else .50
  s=width*(np.arange(n)+phase+rng.uniform(-.083,.083,n))
  def line(x):
   k=np.clip(np.searchsorted(run,x,'right')-1,0,len(run)-2)
   t=np.clip((x-run[k])/np.maximum(d[k],.0000001),0.,1.)[:,None]
   return P[k]*(1.-t)+P[k+1]*t
  Q=line(s)
  du=line(s+width*.35)[:,:3]-line(s-width*.35)[:,:3]
  result.append(np.c_[Q,du,np.broadcast_to([width,high,profile],(n,3))])
 if result:return np.concatenate(result)
def cast_plates(j):
 t0=time.time()
 a=figure(j);p,f,n,L,wear,shade,grain,typ,labels=[a[k] for k in ['p','f','n','light','wear','a','grain','typ','labels']]
 data=np.c_[p,n,L,wear,shade,grain]
 x,y,z=grain.T
 dx=abs(x);b=Body(j)
 sig=coverage(b,grain*(b.height/1.8))
 aa,arm=sig[5:7]
 rng=np.random.default_rng(24713+j)
 regions=[]
 what=typ[f[:,0]]
 def scatter(keys,cond,U,across,high,profile=0.):
  choose=[np.nonzero(labels==key)[0][0] for key in keys if key in labels]
  if not choose:return
  sub=f[np.isin(what,choose)]
  if cond is not None:sub=sub[cond[sub].sum(1)>=2]
  if not len(sub):return
  scale={1:.841,2:.842,3:.83,4:.822,5:.842,6:.591,7:.725}.get(profile,1.)
  Q=centres(data,sub,U,across*scale,high*scale,rng,profile)
  if Q is not None:regions.append(Q)
 # Uniform, small changes in the spacing on either side of a weld
 uz=z+.011*np.cos(12*x+5*z)+.007*np.sin(19*y+2.8*z)
 wav=z+.017*np.sin(x*12+4*z+j)+.012*np.sin(14*y-2*z)+(.072 if j!=0 else .035)*x
 A=aa+.005*np.sin(14*z+17*x)
 scatter(['leg'],None,uz,.0105,.021,1.)
 scatter(['socks'],None,uz,.0109,.023,1.)
 scatter(['shorts'],None,uz+.019*np.cos(dx*14+z*4),.0115,.0238,1.)
 scatter(['sleeve.L','sleeve.R'],None,A,.0101,.0197,2.)
 scatter(['jersey','torso'],arm,A,.0107,.0199,2.)
 scatter(['jersey','torso'],(~arm)&(z<1.188) if j!=0 else (~arm)&(z<1.191),wav+.04*x,.0114,.0222,3.)
 scatter(['jersey','torso'],(~arm)&(z>=1.188) if j!=0 else (~arm)&(z>=1.191),wav-.03*x,.0227,.01085,4.)
 scatter(['boot'],None,y+.13*z,.0098,.0151,5.)
 if j==1:scatter(['ball'],None,p[:,2]+p[:,0]*.163,.0155,.0097,5.)
 # The face is assembled from much smaller strips. Keep the relief across the eyes shallow.
 scatter(['head'],None,z+.0022*np.sin(33*x)+.005*np.sin(26*y),.0092,.00596,6.)
 scatter(['palm'],None,A+.021*x,.0061,.00985,7.)
 plates=np.concatenate(regions)
 print('segments',j,len(plates),round(time.time()-t0,3),flush=True)
 shell=plates[:,6]>.205
 # No steel strip fragments on inside surfaces
 plates=plates[shell]
 # Projected packing on high-curvature areas. The second run sits underneath the principal strips.
 qz=len(plates)
 select=np.isin(what,[k for k,s in enumerate(labels) if s in ['sleeve.L','sleeve.R','leg','torso','jersey','shorts','socks','head']])
 sub=f[select];tri=p[sub]
 size=np.linalg.norm(np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]),axis=1)
 num=int(np.sum(size)*15030.)
 indices=rng.choice(len(sub),size=num,p=(size.astype('d')/size.astype('d').sum()))
 w=rng.random((num,3));w=-np.log(np.maximum(w,.000001));w/=w.sum(1,keepdims=True)
 sample=(w[:,:,None]*data[sub[indices]]).sum(1)
 ishead=typ[sub[indices,0]]==np.nonzero(labels=='head')[0][0]
 near=cKDTree(plates[:,:3])
 d,I=near.query(sample[:,:3],k=1)
 missing=(d>np.where(ishead,.00378,.00764))&(sample[:,6]>.421)
 sample=sample[missing];I=I[missing]
 spaced=cKDTree(sample[:,:3]).query_ball_point(sample[:,:3],r=.00432)
 used=np.zeros(len(sample),bool);chosen=[]
 for k,ls in enumerate(spaced):
  if used[k]:continue
  chosen.append(k);used[ls]=True
 underlay=np.c_[sample[chosen],plates[I[chosen],14:]]
 plates=np.concatenate([plates,underlay])
 o=plates[:,:3];n=unit(plates[:,3:6]);occ=plates[:,6:9];edge=plates[:,9];value=plates[:,10];rst=plates[:,11:14]
 uvec=plates[:,14:17]
 B=unit(np.cross(n,uvec));A=np.cross(B,n)
 aw,ah,profile=plates[:,17:20].T
 aw[qz:]*=.913;ah[qz:]*=.90
 # Perfectly straight rows make the plate work look too mechanical
 N=len(o)
 rnd=lambda x=1:rng.standard_normal(N)*x
 spin=rnd(.113)+np.where(profile==3,.27*np.sin(15*rst[:,0]+.63),0)+np.where(profile==4,.096*np.cos(25*rst[:,0]+.84),0)
 spin[qz:]+=rng.normal(.0,.328,len(o)-qz)
 A,B=A*np.cos(spin)[:,None]+B*np.sin(spin)[:,None],B*np.cos(spin)[:,None]-A*np.sin(spin)[:,None]
 fine=profile>=6
 mid=profile==5
 dscale=np.where(fine,.269,np.where(mid,.664,.868))
 x,y,z=rst.T
 face=(profile==6)&(y<-.170)&(z>1.55)&(z<1.72)&(abs(x)<.062)
 dscale*=np.where(face,.44,1.)
 # A slight random yaw and tilt are independent on each tile
 n=unit(n+(rnd(.053)*np.minimum(1,dscale*2.))[:,None]*A+(rnd(.053)*np.minimum(1,dscale*2.))[:,None]*B)
 A=unit(np.cross(B,n));B=np.cross(n,A)
 offset=((.0025+rnd(.00058))*dscale).clip(.0002,.0042)
 offset[qz:]*=.582
 bond=np.where(profile<4,.194*np.sin(217*x+57*y+1.174)+.065*np.sin(139*y+5*z),.0)
 bond[profile==2]=.134*np.sin(y[profile==2]*197+42*z[profile==2])
 loc=o+n*offset[:,None]+B*((rnd(.077)+bond)*ah)[:,None]
 w=.5*aw*np.clip(.965+rnd(.063),.78,1.16)
 h=.5*ah*np.clip(1.026+rnd(.084),.79,1.24)
 # Narrow bevel, rough forged sides and a softly polished top
 wlim=np.minimum(w,h)
 bevel=np.minimum(.00059*dscale,wlim*.17)
 sides=np.array([[-1,-1],[1,-1],[1,1],[-1,1]])[None,:,:]
 di=A[:,None]*sides[:,:,0:1];dj=B[:,None]*sides[:,:,1:]
 tilt=unit(di+dj)
 flake=(.956+rnd(.087)).clip(.64,1.175)
 flake*=np.where(rng.random(N)>.971,.632,1.)
 flake[qz:]*=.762
 flake[face]=.903+(flake[face]-.939)*.493
 lf=np.clip(occ[:,0],.0,1.)
 crown=unit(n[:,None]+tilt*.032)
 verts=[];normals=[];colour=[];AO=[]
 for shift,cut,fn,gain in [
  (-.0048*dscale,0*bevel,unit(tilt+.09*n[:,None]),.32),
  (-.71*bevel,.0*bevel,unit(tilt+.558*n[:,None]),.756),
  (0*bevel,bevel,crown,1.024)]:
  ring=loc[:,None]+(w-cut)[:,None,None]*di+(h-cut)[:,None,None]*dj+n[:,None]*shift[:,None,None]
  verts.append(ring);normals.append(fn)
  rgb=np.stack([flake*gain*value,edge,.5+.45*np.tanh((flake-.94)*5)],1)
  colour.append(np.tile(rgb[:,None],(1,4,1)))
  AO.append(np.tile(lf[:,None],(1,4)))
 linear=lambda a:np.concatenate(a,1).reshape(-1,3)
 localfaces=[]
 for base in (0,4):
  for m in range(4):
   k=(m+1)%4
   localfaces.extend([[base+m,base+k,base+k+4],[base+m,base+k+4,base+m+4]])
 localfaces.extend([[8,9,10],[10,11,8]])
 tri=(np.array(localfaces)[None]+np.arange(N)[:,None,None]*12).reshape(-1,3)
 uv=np.repeat(occ[:,1:],12,axis=0)
 np.savez(work/f'tabs{j}.npz',p=linear(verts).astype('f'),n=linear(normals).astype('f'),c=linear(colour).astype('f'),
         ao=np.concatenate(AO,1).ravel().astype('f'),f=tri.astype('i'),uv=uv.astype('f'),profile=profile.astype('u1'))
 print('made',j,N,'plates, seconds',round(time.time()-t0,3),flush=True)
if __name__=='__main__':
 for n in ([int(k) for k in sys.argv[1:]] if len(sys.argv)>1 else [0,1,2]):cast_plates(n)
