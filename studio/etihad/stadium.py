from craft import *
# Four radiused quadrants. tangent T points counterclockwise, e faces away from field.
def side(g):return X if g==0 else Y if g==1 else -X if g==2 else -Y
def tan(g):return side((g+1)%4)
def rail(g,u,d=0,z=0,normal=False):
 u=np.asarray(u);w=abs(u);e=side(g);t=tan(g);k=.70 if g%2==0 else .61
 r=16+d;run=44.6 if g%2==0 else 25.8;off=25.8 if g%2==0 else 44.6
 a=np.maximum(0,w-k)/(1-k)*pi*.25
 bulge=(.9+.054*np.asarray(d))*(1-np.minimum(1,w/k)**2)
 xx=off+r*np.cos(a)+bulge;yy=(np.minimum(1,w/k)*run+r*np.sin(a))*np.sign(u)
 p=np.asarray(xx)[...,None]*e+np.asarray(yy)[...,None]*t+np.asarray(z)[...,None]*Z
 if not normal:return p
 a=g*pi/2+a*np.sign(u)+np.where(w<k,u*.07/k,0)
 return p,a
def chair():
 use('_chair')
 # seats face -Y, rolled lip and curved support
 xx=np.array([-.227,-.196,.196,.227])
 p=np.array([np.array([xx,.045*(np.abs(xx)/.23)**2*-1+y,np.ones(4)*z-(np.abs(xx)>.21)*b]).T for y,z,b in [(.008,.34,0),(.06,.60,0),(.075,.692,.045),(.101,.71,.045),(.13,.66,.05),(.089,.31,0)]])
 grid(p,'ffffff',SEAT,oc=np.tile([.58,.98,1,1,.87,.54],(4,1)).T)
 grid(np.array([np.array([[x,y,z-(.018 if abs(x)<.2 else 0)] for x in xx])for y,z in [(-.185,.081),(-.21,.136),(-.22,.418),(-.175,.43),(-.148,.11)]]),'f7faff',SEAT,oc=.76)
 box([0,-.03,.235],[.058,.16,.39],'6c7f90',METAL,oc=.65)
 use('_far')
 pp=[]
 for y,h in [(-.13,.075),(-.207,.41),(.012,.435),(.073,.7),(.118,.70),(.05,.08)]:pp.append([[-.229,y,h],[.229,y,h]])
 grid(np.array(pp),'ffffff',SEAT,oc=np.tile([.52,.93,.86,1,.9,.45],(2,1)).T)
def letterfield(label):
 if label=='ETIHAD':
  mask=np.array(atlas.can.getchannel('A'));x,y,w,h=np.rint(np.array(atlas.rect['etihad'])*AT).astype(int)
  return mask[y:y+h,x:x+w]>100
 return np.asarray(fit(label,1000,360,'black').getchannel('A'))>120
def words(g,tier,r,rows,p,mask,c):
 if g==0:
  lo,tot=[(2,53),(0,53),(0,53)][tier];h=r+([0,27,44][tier]);span=45
  u=.5-p[:,1]/(2*span);v=1-(h-lo)/tot
 elif g==1 and tier==0:
  u=.5+p[:,0]/51;v=1-(r-9)/13
 else:return
 iy=np.clip(np.array(v*mask.shape[0],int),0,mask.shape[0]-1)
 matches=mask[iy,np.clip((u*mask.shape[1]).astype(int),0,mask.shape[1]-1)]& (u>0)&(u<1)&(v>=0)&(v<1)
 c[matches]=rgb('f5fcff')
def wall(g,u,f,b,c,m=CAST,oc=1):
 ribbon(rail(g,u,*f),rail(g,u,*b),c,m,oc)
def belt(g,u,d,z,h,col,m=MAT,oc=1):
 wall(g,u,(d,z-h*.5),(d,z+h*.5),col,m,oc)
def bar(g,u,d,z,r,c,m=METAL,s=6):path(rail(g,u,d,z),r,c,m,s)
def textbar(g,d,z,tex,width,height,c=W,m=INKED,off=0):
 u=np.linspace(off-width/2,off+width/2,49)/((44.6/.70) if g%2==0 else (25.8/.61))
 p=rail(g,u,d,z)[::-1]
 grid(np.array([p-Z*height/2,p+Z*height/2]),c,m,tex=tex)
def stands(g):
 rng=np.random.default_rng(978+g)
 use('bowl')
 e=side(g);t=tan(g);u=np.linspace(-1,1,101);nblocks=12 if g%2==0 else 10
 mask=letterfield('CITY' if g==0 else 'ETIHAD')
 levels=[(.02,.68,27,.795,.369),(18.25,13.4,16,.808,.484),(29.3,24.45,23,.806,.569)]
 if g==1:levels=levels[:1]+[(18.25,13.4,44,.807,.512)]
 # blue level ribbons, individual concrete treads, vomitories & handrails
 for tier,(start,h,n,tr,rise) in enumerate(levels):
  mid=np.linspace(-1+1/nblocks,1-1/nblocks,nblocks)
  startwall=start-.48;dz=h-.02
  for z,ht,col,mat,off in [(dz-.55,1.15,'1e3244',METAL,0),(dz+.125,.63,'65addb',MAT,-.02),(dz-.86,.115,'effaff',LAMP,-.03),(dz+.54,.07,'e2ebf4',METAL,-.03)]:
   if tier==0 and g==2:
    for uu in [np.linspace(-1,-.042,51),np.linspace(.042,1,51)]:belt(g,uu,startwall+off,z,ht,col,mat)
   else:belt(g,u,startwall+off,z,ht,col,mat)
  if tier:
   # hospitality box and trusses, shadows beneath overhang
   for d,z,ht,col,mode in [(start+2.9,h-1.66,3.85,'0c1725',GLASS),(start+2.75,h-2.58,.22,'6b7882',METAL),(start+.01,h-1,1.04,'161e25',CAST)]:
    belt(g,u,d,z,ht,col,mode,.56)
   wall(g,u,(start-.46,h-1.19),(start+4.4,h-1.65),'373d43',METAL,.73)
   s=np.linspace(-1,1,69);p=rail(g,s,start+2.7,h-3.18);beams(p,p+2.66*Z,.071,SLATE)
   p=rail(g,s[::2],start+2.5,h-1.76);boxes(p,(.25,.34,.07),'ffe8bc',LAMP)
   bar(g,u,startwall,h+.86,.032,MET)
   ps=rail(g,u,startwall,h+.35);beams(ps,ps+.51*Z,.018,MET)
   tex=['east','pg','cb','south'][g] if tier==1 else 'mc'
   if g==2 and tier==1:tex='etstad'
   textbar(g,startwall-.068,h+.08,tex,13 if tex in ['pg','cb'] else 9,.49,'ffffff',LIT)
   for offset in (-19,19):
    textbar(g,startwall-.062,h+.11,'etihad' if tier==1 else 'city',5.5,.53,'ffffff',LIT,offset)
  for r in range(n):
   d=start+r*tr;z=h+rise*r
   a=rail(g,u,d,z);b=rail(g,u,d+tr,z)
   stepgap=.044 if tier==0 and g==2 and r<13 else -1
   keep=np.abs((u[1:]+u[:-1])/2)>stepgap
   for pa,pb,col,ao in [(b,a,'45505a',.57),(a,a-rise*Z,'52606c',.65)]:
    quads(np.stack([pa[:-1],pa[1:],pb[1:],pb[:-1]],1)[keep],col,CAST,ao)
   # straighten spacing by evaluating real lengths on each row
   lengths=np.r_[0,np.cumsum(np.linalg.norm(np.diff(a,axis=0),axis=1))]
   nseats=int(lengths[-1]/.473)
   us=np.interp(np.linspace(.27,lengths[-1]-.27,nseats),lengths,u)
   bno=np.floor((us+1)*.5*nblocks).astype(int).clip(0,nblocks-1);pos,ang=rail(g,us,d+.563,z,True)
   dist=np.abs(np.interp(us,u,lengths)-np.interp(mid[bno],u,lengths))
   ok=(dist>.68)&(np.abs(us)>stepgap)
   erow=2 if tier==0 else (12 if tier==1 and g==1 else 4)
   if erow<=r<erow+6:ok&=dist>1.64
   if g==1 and tier==1 and r>30:ok&=~((dist<1.5)&(r<36))
   if g==2 and tier==0 and r<6:ok&=abs(pos[:,1])>17.35
   if g==2 and tier==0 and r<13:ok&=abs(pos[:,1])>3.1
   if tier==2 and g%2==0:ok&=r<(n+.6-11*abs(us)**3)
   if g==2 and tier==1 and 5<r<10:ok&=np.abs(pos[:,1])>5
   cc=np.clip(rgb('51ade5' if tier<2 else '60b3e4')*rng.uniform(.87,1.1,(len(us),1)),.04,1)
   if g==2:cc[(np.abs(pos[:,1])<(17 if tier!=1 else 24))]=rgb('375b8a')*rng.uniform(.92,1.08)
   words(g,tier,r,n,pos,mask,cc)
   many('_chair' if tier==0 else '_far',pos[ok],ang[ok]-pi/2,c=cc[ok])
   # double riser gangways in contrasting concrete
   sg=mid[np.abs(mid)>stepgap];st,sa=rail(g,sg,d+.49,z+.02,True)
   if not (erow<=r<erow+5):
    boxes(st,(tr,1.13,.07),'929698',CAST,sa)
    boxes(rail(g,sg,d+.65,z+rise*.25),(.4,1.1,rise*.5),'b6b1a3',CAST,sa)
    if r%3==0:boxes(rail(g,sg,d+.43,z+.10),(.036,1.06,.047),'e6c962',MAT,sa)
   if r in (erow,)+((30,) if g==1 and tier==1 else ()):
    for q in mid:
     pp,angl=rail(g,q,d+tr*2.75,z+rise*1.42,True)
     with at(pp,angl-pi/2):
      box([0,1.94,.55],[2.68,.32,2.65],'080c14')
      box([0,1.95,1.95],[2.93,1.45,.26],'263847')
      box([0,1.166,1.96],[1.5,.057,.22],'51ac9b',LAMP)
      for f in [-1,1]:
       box([f*1.35,.2,.4],[.17,4.58,1.05],SLATE,CAST,axis(X,atan2(rise,tr)))
       rod([f*1.39,-1.95,.18],[f*1.39,2.45,2.6],.044,MET,s=5)
       for l in range(3):rod([f*1.39,l*2-1.91,l*1.11-.36],[f*1.39,l*2-1.91,l*1.11+.31],.032,MET,s=5)
   if (g==1 and tier==1 or g==3 and tier in (0,2)) and r%2==0:
    # rail seating
    for center in np.linspace(-1,1,nblocks+1):
     wi=(.72 if r not in range(erow,erow+6) else .62)/nblocks
     us2=np.linspace(max(-1,center-wi),min(1,center+wi),5)
     a2=rail(g,us2,d+.057,z+.85);path(a2,.019,'5f8ba5',METAL,4);beams(a2[::2],a2[::2]-.85*Z,.018,'536982',METAL,4)
  end=start+n*tr;top=h+n*rise
  wall(g,u,(end,top-rise),(end,top+2.4),'293e4d',METAL,.62)
  bar(g,u,end,top+2.4,.092,SLATE)
 if g%2==0:
  veryback=rail(g,u,48.27-5.54*u*u,40.75-10.1*u*u)
  ribbon(veryback-Z*17,veryback,'192733',GRID,.54)
 if g%2:
  pp=rail(g,u,55 if g==1 else 49,36)
  ribbon(pp-Z*9,pp+Z*6,'182735',GRID,.49)
  for h in (37,39,40):path(pp+Z*(h-36)-side(g)*.2,.15,'899398',METAL)
 if g==2:
  box([-66,0,16.56],[3,11,.54],DARK,METAL)
  for y in [-3.6,-1,2.1,3.6]:
   rod([-65.3,y,16.8],[-65.3,y,18.21],.055,MET)
   box([-65.4,y,18.3],[1.03,.48,.49],INK)
   rod([-65.1,y,18.33],[-64.6,y,18.33],.185,DARK,METAL,s=10,caps=True)
def roofheight(g,u,f):
 # continuous saddle on the sides, two higher canopies at the ends
 w=np.abs(u)
 if g%2==0:return 43.3-10.6*w**2+(1-f)*1.0+1.6*np.sin(pi*f)
 return (45.4 if g==1 else 43.2)-3.4*w**2+1.4*np.sin(f*pi)+(1-f)*2.1
def roofat(g,u,f):
 u=np.asarray(u);inner=4.0+1.50*(1-u*u) if g%2==0 else (3.2+.9*(1-u*u))
 outer=51-5*u*u if g%2==0 else (59 if g==1 else 54)-5*u*u
 return rail(g,u,inner*(1-f)+outer*f,roofheight(g,u,f))
def canopy(g):
 use('roof')
 rng=np.random.default_rng(1000+g);u=np.linspace(-1,1,145);s=np.linspace(-1,1,31)
 # restrained transparent inner edge is approximated with a tinted polycarbonate laminate
 for a,b in zip([0,.047,.125,.245,.375,.49,.61,.74,.87,.963],[.047,.125,.245,.375,.49,.61,.74,.87,.963,1]):
  p=roofat(g,u,a);q=roofat(g,u,b)
  light='a7bfc8' if a<.245 else ('ced4d7' if g%2==0 else 'edeff0')
  colors=color(light)*rng.uniform(.924,1.034,(len(u)-1,1))
  ribbon(p,q,colors,ROOF)
  path(p-.1*Z,.104 if a in [0,.245,.963] else .063,'75818c',METAL,6)
  to=roofat(g,s,a)-.32*Z;fr=roofat(g,s,b)-.32*Z
  beams(to,fr,.145,'485967',METAL)
  beams(roofat(g,u[1::2],a)-.16*Z,roofat(g,u[1::2],b)-.16*Z,.057,'798797',METAL,5)
  if a>=.245:
   beams(p[::4]+.12*Z,q[::4]+.12*Z,.082,'f6f6f3',METAL,5)
  if a>=.125:
   beams(to,fr-1.54*Z,.066,'647581')
   beams(to-1.54*Z,fr,.056,'576675')
   beams(to-1.54*Z,fr-1.54*Z,.113,'536472')
 if g%2:
  for edge in (-1,1):
   zs=np.linspace(0,1,20);pp=roofat(g,np.full_like(zs,edge),zs)
   gg=(g+edge)%4;qq=roofat(gg,np.full_like(zs,-edge),zs)
   ribbon(pp,qq,'92b4c1',GRID)
   beams(pp,qq,.16,'718598')
   beams(pp[:-1],qq[1:],.1,'364b58')
  # large curved truss, suspended catwalk at ends
  for f in (.226,.74):
   pt=roofat(g,u,f)-1.24*Z
   path(pt,.24,'526675',METAL)
   path(pt-1.5*Z,.23,'687884',METAL)
   beams(pt[::2],pt[::2]-1.5*Z,.095,'d3dadb')
   beams(pt[::2][:-1],pt[2::2]-1.5*Z,.085,'8e9ea8')
  for a in (-.775,.775):
   center=rail(g,a,25,28.8)
   with at(center,atan2(*side(g)[1::-1])-pi/2+a*.39):
    box(O,[12.7,.8,7.54],INK,METAL)
    decal('big',[0,-.43,0],12.22*X,6.86*Z,m=SCREEN)
    for x in (-4.5,4.5):box([x,0,7],[.32,.32,9],SLATE,METAL)
 rim=roofat(g,u,1);ribbon(rim,rim-.88*Z,'8e9da6',METAL)
 path(rim-.93*Z,.122,'cdd6da',METAL)
 # front gantry, continuous truss and lamps
 railpts=roofat(g,u,.083)-1.33*Z
 for k in (0,.52,1.15):path(railpts+k*Z,.097 if k==0 else .052,'405365',METAL)
 beams(railpts,railpts+1.21*Z,.046,SLATE)
 inside=roofat(g,u,.033)-1.4*Z
 ribbon(inside,railpts,'53616c',METAL)
 for k in (0,.44,.96):path(inside+k*Z,.06,'344250',METAL,5)
 beams(inside,inside+.98*Z,.04,'455865',s=5)
 beams(inside[:-1],inside[1:]+Z,.047,'5e7180',s=5)
 for fx in np.linspace(-.956,.956,24 if g%2==0 else 18):
  a=roofat(g,np.array([fx]),.085)[0];p,rr=rail(g,fx,0,0,True)
  with at(a-2*Z,rr-pi/2):
   box(O,(3.6,.5,.89),'192636',METAL)
   boxes([[l*.67,-.27,j*.37]for l in range(-2,3)for j in [-.5,.5]],(.575,.056,.295),'f4fcff',NEON)
   for x in (-1.4,1.4):box((x,0,.7),(.085,.079,.81),SLATE,METAL)
   for x in (-1.42,1.42):
    box([x,.2,-.74],[.5,.62,.76],DARK,METAL)
   if abs(fx)<.4 and g%2==0:
    box([0,.1,-1.01],[.45,.52,1.15],INK)
def build():
 chair()
 for g in range(4):stands(g);canopy(g)

