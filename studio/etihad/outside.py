from craft import *
from stadium import rail,side,tan,roofat,roofheight
GROUND=5.6
def wrap(g):
 use('shell');u=np.linspace(-1,1,161);v=roofat(g,u,1);q=v-side(g)*(2.1 if g%2==0 else 4.1)
 q[:,2]-=.67
 def rr(z,extra=0):return q*V(1,1,0)+np.asarray(z)[...,None]*Z+extra*side(g)
 def edge(d,h0,h1,col,m=METAL):
  ribbon(rr(h0,d),rr(h1,d),col,m)
 edge(-1.,GROUND-1,q[:,2],'374957',GLASS)
 edge(.09,GROUND-1,17.,'bac3c8',GRID)
 if g%2==0:
  edge(0,17.,q[:,2],'59636c',GRID)
  for l in np.linspace(17.3,31.8,19):path(rr(l,.21),.082,'82909b',METAL,5)
  for f in [.3,.42,.57,.72,.85,.96]:path(rr((q[:,2]-30)*f+30,.21),.078,'84919a',METAL,5)
  for z in [11.,16.9,22.3,27.45,32.2]:path(rr(z,.28),.198,'b9c2c9',METAL)
  p=rr(GROUND,.31)[::5];b=rr(q[:,2],.34)[::5]
  beams(p,b,.28,'bec7d0',METAL,8)
  beams(b-7*Z,b+side(g)*2.4,.19,'bec7d0')
  for a in [-.94,-.8,-.55,.55,.80,.94]:
   pos,th=rail(g,a,49,GROUND,True)
   with at(pos,th-pi/2):
    box((0,0,2.82),(12,1,6),'2d4a63',GRID)
    for x in np.linspace(-4.5,4.5,6):
     box([x,-.552,1.47],[1.6,.148,2.92],INK,METAL)
     for y in np.linspace(-.65,.65,6):box([x+y,-.661,1.41],[.027,.072,2.814],MET)
 else:
  edge(.21,16,q[:,2],'c6cacf',ROOF)
  beams(rr(16,.42),rr(q[:,2],.42),.105,'adb9c1',METAL)
  for z in (10.45,25.7,32.2):edge(.74,z-1.24,z+1.646,'364854',GLASS)
  a0=roofat(g,0,1);s=side(g);t=tan(g)
  if g==3:decal('etstad',a0-s*2.91-Z*6.56,t*40,Z*3.18,'153046',INKED)
 # exposed cable ring
 path(v-.08*Z,.255,'929ca4',METAL)
def reception(g):
 use('shell')
 with at(side(g)*95.94+Z*GROUND,g*pi/2+pi/2):
  # local -Y faces away from building
  for x in np.arange(-16,16,2):
   for z in np.arange(1.12,18,2.24):
    face([x+1,-.2,z],1.986*X,2.232*Z,'6696ac' if g==2 else '54788f',GLASS)
  box([0,2.667,8.95],[32.1,5.64,17.99],'2e414c',METAL)
  for x in np.arange(-16,17,2):
   box((x,-.247,8.96),(.071,.182,17.95),DARK,METAL)
   if x%8==0:box((x,-.302,8.96),(.112,.162,18.38),MET,METAL)
  for z in np.arange(0,18.5,2.24):box((0,-.278,z),(32.19,.105,.06),INK,METAL)
  box([0,-.312,18.1],[32.4,.38,.31],'bac4cc',METAL)
  # reception door assembly
  box([0,-1.17,3.27],[13,3.2,.259],'667079',METAL)
  box([0,-.996,3.95],[13.25,1.57,1.31],'132e45',METAL)
  for x in np.linspace(-5.7,5.7,10):
   a=(x,-.903,1.523);box(a,[1.215,.1,3.1],'426071',GLASS)
   for s in (-1,1):box(np.array(a)+X*s*.601-Y*.087,[.057,.14,3.15],MET,METAL)
   rod([x+.36,-1.067,1.04],[x+.36,-1.067,1.88],.028,MET)
   box([x,-2,3.1],[.83,.118,.047],'fff0c4',LAMP)
  if g==2:
   decal(txt('WELCOME',810,136),[0,-.44,11.508],11.65*X,1.83*Z,m=LIT)
   decal('cb',[0,-.45,8.43],11*X,.76*Z,m=LIT)
  else:
   face([0,-.6,11.55],11.24*X,12.46*Z,'3894ce',MAT)
   decal('ct',[0,-.65,11.7],9*X,3.08*Z,m=LIT)
   decal(txt('C.T.I.D',402,148),[-9,-.65,8.19],6.51*X,1.97*Z,'c3e5ff',INKED)
  decal(txt('EAST RECEPTION' if g==0 else 'MAIN RECEPTION',928,80),[0,-1.8,3.95],9.05*X,.645*Z,m=LIT)
  # mounted sign and circular badge panel
  for z in (20.15,22.61):box([0,-.427,z],[29,.14,.14],'33414b',METAL)
  decal('etstad',[0,-.581,21.45],28.1*X,2.271*Z,m=LIT)
  rod([0,.09,27],[0,-.68,27],3.73,'263441',METAL,88,True)
  decal('crest',[0,-.72,27],7.37*X,7.37*Z,m=LIT)
  for s in [-1,1]:
   for d in range(5):
    x=(8.39+d*1.65)*s
    cyl([x,-4,.58],.088,1.161,'717884',METAL,10)
    cyl([x,-4,1.07],.091,.105,'f2f4ed',LAMP,10)
  decal('crest',[0,-9,.034],6*X,6*Y)
def helix():
 use('_helix')
 cyl([0,0,.22],12.7,.54,'808995',CAST,68)
 cyl([0,0,12.2],6.72,24.4,'606975',GRID,64)
 # full sloping walkway with an open centre and illuminated bullnose
 a=np.linspace(-pi*.18,T*4.46,280);z=(a-a[0])/(a[-1]-a[0])*22+.45
 rr=np.stack((np.cos(a),np.sin(a),0*a),1)
 def band(r,dz):return rr*r+(z+dz)[:,None]*Z
 for r0,r1,h0,h1,c,m in [(6.8,12.25,0,0,'91989c',CAST),(6.8,12.28,-.44,-.44,'494745',CAST),(12.19,12.19,-.43,.994,'9ca4ad',METAL),(12.215,12.215,-.375,.944,'4ba9df',MAT),(12.235,12.235,.941,1.07,'acdcfb',LAMP),(12.245,12.245,-.482,-.379,'a7afaf',METAL)]:
  ribbon(band(r0,h0),band(r1,h1),c,m)
 path(band(12.135,1.274),.043,MET)
 beams(band(12.11,.89)[::2],band(12.11,1.273)[::2],.027,MET)
 beams(band(11.6,-.552)[::4],band(9.94,-.552)[::4],.104,'c1ebff',LAMP,6)
 for angle in np.arange(16)*T/16:
  rod(dr(angle)*9.69,dr(angle)*9.69+Z*23.72,.231,'8d9298',CAST,8)
 for z1,r,h,c in [(23.724,12.436,.63,'a4acb6'),(24.42,10.2,1.18,'bec5cb'),(25.3,7.5,.83,'acb6c3'),(26,5,1.19,'959faf')]:
  cyl(Z*z1,r,h,c,ROOF,64)
 for ra in np.arange(8)*T/8:rod(Z*24.02+dr(ra)*11.4,Z*31.63+dr(ra)*.59,.192,'404c58',METAL)
 for f in np.arange(1,16)/16:
  b=-.18*pi+(T*4.46+.18*pi)*f;p=np.linspace(b-.38,b+.38,13)
  def label(t,h):
   vv=np.stack([np.cos(t),np.sin(t),0*t],1)
   return vv*12.31+(((t-a[0])/(a[-1]-a[0])*22+.723+h)[:,None])*Z
  grid(np.array([label(p,-.335),label(p,.335)]),W,LIT,tex='mc')
def ropes():
 helix();use('shell')
 for g in (0,2):
  for k in (-1.19,-.399,.399,1.19):
   s=1 if k>0 else -1
   f=abs(k)>.8
   p=side(g)*(89.83 if f else 103.89)+tan(g)*(72.4 if f else 26.44)*s+Z*GROUND
   a=g*pi/2+(.455*s if f else .0)
   put('_helix',p,a+pi/2,c='ffffff')
   top=p+Z*((53.5 if f else 61.88))-dr(a)*1.5
   rod(p+Z*26,top,.884,'6b7983',METAL,12,True,.408)
   for r in np.linspace(.22,1,6):
    t=(p+Z*26)*(1-r)+top*r;cyl(t,.93-r*.405,.227,MET,METAL,12)
   cyl(top+Z*.208,.17,.425,'ff5631',LAMP,8)
   for u in np.linspace(-.213,.213,6):
    j=np.clip((.776 if f else .263)*s+u,-.995,.995)
    edge=roofat(g,np.array([j]),.243)[0]
    rod(top,edge,.074,'59666c',METAL,6)
    rod(edge,edge+unit(top-edge)*1.56,.178,'6a7178',METAL,7)
   for v in (-1,1):
    anchor=p+dr(a)*13.46+tp(a)*6.475*v
    rod(top,anchor,.089,'505d69',METAL,7);rod(anchor,anchor+unit(top-anchor)*3.7,.262,'a1a7aa',METAL,10)
    cyl(anchor,.81,1.446,'a5a6a0',CAST,12)
   for l in range(1,5):
    box(p-dr(a)*12+Z*(l*4.79),[9,6,.63],DARK,CAST,a)
 # North and south canopy head frames
 for g in [1,3]:
  for x in [-1,1]:
   p=side(g)*(114 if g==1 else 110)+X*(24*x)
   top=p+side(g)*2+Z*(71 if g==1 else 66)
   for s in (-1,1):
    v=p+X*s*14.61+Z*8
    rod(v,top,.98,'414955',METAL,12,True,.715)
    for h in [.31,.56,.86]:rod(v*(1-h)+top*h-X*.735,v*(1-h)+top*h+X*.735,.55,'868f98',METAL,8)
   rod(top-Z*11-X*2.64,top-Z*11+X*2.64,.646,DARK,METAL,12)
   for u in np.linspace(-.91,.91,14):
    b=roofat(g,u,.251)
    if x*b[0]<-1:continue
    rod(top,b,.084,'70828e',METAL,6);rod(b,b+unit(top-b)*2.42,.19,MET,METAL,8)
   for xx in (-4,4):rod(top,p+side(g)*14+X*xx+Z*GROUND,.163,'4d5662',METAL)
def precinct():
 use('campus');rng=np.random.default_rng(452)
 # The paved podium is an annulus to accommodate the sunken pitch
 for g in range(4):
  s,t=side(g),tan(g)
  pts=np.linspace(-1,1,101)
  a=rail(g,pts,11,GROUND);b=rail(g,pts,123,GROUND)
  ribbon(a,b,'aaa9a3',PAVE)
  ribbon(a,a-6*Z,'596471',CAST)
  ribbon(b,b-6*Z,'878581',CAST)
  for k in [68,80,116,120]:
   ribbon(rail(g,pts,k,GROUND+.011),rail(g,pts,k+.8,GROUND+.011),'757a7c',PAVE)
  for i,p in enumerate(np.arange(-105,106,15)):
   pos=s*(143 if not g%2 else 162)+p*t+GROUND*Z
   if abs(p)<9:continue
   rod(pos,pos+Z*11.4,.101,'454d52',METAL,8,r2=.067)
   for j in [-1,1]:
    b=pos+Z*11.7+j*t*1.7
    rod(pos+Z*11.1,b,.053,MET)
    box(b,(.55,.75,.175),'e4f6ff',NEON)
  for i in [-69,-43,-15,13,43,69]:
   base=s*(117 if not g%2 else 144)+t*i+Z*GROUND
   for m in range(5):
    pos=base+t*1.19*m
    cyl(pos+.48*Z,.105,.96,'474644',METAL,9)
    cyl(pos+.81*Z,.11,.06,'b7c5c5',METAL,9)
 # block at North Stand and hotel
 for x,w,y,h in [(-49,27,130,33),(49,33,135,28),(0,73,128,13)]:
  box([x,y,h/2+GROUND],[w,26,h],'7b8d94',TOWER)
  box([x,y,h+GROUND],[w+.16,26.37,.58],MET,ROOF)
  for i in np.arange(-w/2,w/2,2.5):
   box([x+i,y+13.4,h*.5+GROUND],[.25,1,h],'b99970',METAL)
  for idx in range(int(w/6)):box([x+rng.uniform(-w*.33,w*.33),y+rng.uniform(-7,7),h+6.59],[4.5,2.5,1.54],'71797d',METAL)
 decal(txt('MEDLOCK SQUARE',885,62,'reg'),[0,141.7,14],-X*24,Z*1.83,m=LIT)
 # Co-op Live impression and service core
 box([37,281,19],[123,93,37],'362f2b',GRID)
 for x in np.arange(-22,98,2.35):box([x,234,22],[1.32,1.18,32],'645347',METAL)
 box([37,281,38],[118,90,1.4],'797674',ROOF)
 decal(txt('Co-op Live',520,116),[35,232,22],X*33,Z*7.24,'f8f0d8',LIT)
 # stylised terraces & the Manchester skyline, retaining open spaces on the campus
 use('_terrace')
 box([0,0,.4],[1,1,.8],'f7f7ff',TOWER)
 for s in (-1,1):
  quad([-.51,s*.545,.786],[.51,s*.545,.786],[.51,0,1],[-.51,0,1],'786664',ROOF)
 use('_tower')
 box([0,0,.502],[1,1,1],'ffffff',TOWER);box([0,0,1.02],[.64,.71,.045],'979494',METAL)
 use('_tree')
 rod(O,Z*.711,.035,'513c31',MAT,5)
 for i in range(6):
  a=i*2.46
  pt=dr(a)*rng.uniform(.098,.215)+Z*rng.uniform(.516,.85)
  orb(pt,[.261,.269,.303],tone('839661',rng.uniform(.66,1.18)),MAT,6,4,a)
 use('city')
 face([0,0,-.22],X*10000,Y*10000,'4e5a57',ASPHALT)
 for i in range(4):
  ss=side(i);tt=tan(i)
  for x in [188,204,428,674,882]:
   face(ss*x+Z*(-.19+i*.006),ss*13,tt*2035,'3e4449',ASPHALT)
   if x==188:
    boxes([ss*x+tt*y-Z*.086 for y in np.arange(-512,512,8)],[3,.122,.016],'bab7ad',MAT,i*pi/2+pi/2)
  for k in range(71):
   m=rng.integers(-36,36);pos=ss*(224+6*rng.random())+tt*5*m+Z*1.19
   box(pos,[3.86,2.22,2.2],rng.choice(['666967','89959c','29333b','bcbcb8','8a484b']),METAL,i*pi/2)
  for j in range(-14,15):
   for n in range(7):
    pp=ss*(272+93*n)+tt*(j*59)+V(rng.uniform(-18,18),rng.uniform(-11,11),0)
    if abs(pp[0])<140 and pp[1]>140 and pp[1]<390:continue
    if abs(pp[0])>abs(pp[1])*1.04 and i%2==1:continue
    if abs(pp[1])>abs(pp[0])*.965 and i%2==0:continue
    if rng.random()<.71:
     for a in [-1,1]:
      put('_terrace',pp+a*ss*15,i*pi/2+pi/2,[rng.uniform(38,52),rng.uniform(9,17),rng.uniform(8,14)],c=rng.choice(['b68571','a7806d','ba9d85','a78878','987969']))
    else:put('_tower',pp,i*pi/2,[rng.uniform(24,61),rng.uniform(21,54),rng.uniform(6,36)],rng.choice(['a79d96','9b9388','837f7e','acaba3','986855']))
  for z in range(285):
   pp=ss*rng.uniform(172,804)+tt*rng.uniform(-543,543)
   if abs(pp[0])<150 and pp[1]>166 and pp[1]<390:continue
   put('_tree',pp,rng.uniform(0,6),rng.uniform(5,18),c=rng.choice(['ddd58b','adc887','b8c7a3','7b9a76']))
 for i in range(300):
  a=rng.uniform(0,T);dist=rng.uniform(820,1990);pp=dr(a)*dist
  ht=rng.uniform(22,81)*(2.4 if abs(a-3.18)<.42 else 1)
  put('_tower',pp,a,[rng.uniform(35,70),rng.uniform(24,65),ht],rng.choice(['acb5ba','b2afb2','76787e','7d7e77']))
 use('campus')
 for g in range(4):
  for j in range(54):
   p=side(g)*(rng.uniform(153,165)+(8 if g%2==1 else 0))+tan(g)*rng.uniform(-114,114)+Z*GROUND
   if abs(p[1])<17 and g in [0,2]:continue
   put('_tree',p,rng.random()*6,rng.uniform(5,10),'c9bc84')
 # academy spanning footbridge
 a=V(110,-121,10);b=V(274,-253,10)
 with at(a,atan2(-132,164)):
  box([106,0,0],[212,6.1,.99],'84939b',METAL)
  for s in (-1,1):
   box([106,3*s,1.24],[212,.34,1.87],'7fabb9',GRID)
   x=np.linspace(0,212,73)
   high=np.stack((x,x*0+3*s,.72+14*np.sin(x*pi/212)),1)
   low=np.stack((x,x*0+3*s,x*0),1)
   path(high,.34,W,METAL);beams(high,low,.08,MET)
   for i in (8,103,204):rod([i,3*s,-10],[i,3*s,0],.73,'808585',CAST)
def build():
 for g in range(4):wrap(g)
 for g in (0,2):reception(g)
 ropes();precinct();finishSite()


def finishSite():
 use('roof')
 for g in (0,2):
  t=np.linspace(-.548,.548,85);f=np.linspace(.67,.505,11);x,v=np.meshgrid(t,f)
  p=roofat(g,x,v)+Z*.292
  grid(p,'1c3546',INKED,tex='etstad')
  for r in np.linspace(.39,.859,4):
   a=roofat(g,np.linspace(-.929,.929,101),r)
   path(a+.09*Z,.074,'656c73',METAL)
  for s in [-1,1]:
   a=roofat(g,np.linspace(.634*s,.892*s,11),.663)
   b=roofat(g,np.linspace(.634*s,.892*s,11),.862)
   ribbon(a+.213*Z,b+.213*Z,'668094',GLASS)
   beams(a+.266*Z,b+.266*Z,.071,'c3cacf',METAL)
   for x in np.linspace(0,1,5):path(a*(1-x)+b*x+.238*Z,.09,MET)
 # approach lighting / paving furniture
 use('campus')
 for g in range(4):
  e,t=side(g),tan(g)
  for i in [-91,-78,-38,-33,33,38,78,91]:
   p=e*(119.7 if g%2==0 else 150)+t*i+Z*GROUND
   with at(p,g*pi/2+pi/2):
    rod(O,Z*10.759,.101,'475465',METAL,9,r2=.063)
    for a in (.45,10):cyl(Z*a,.116,.29,MET,METAL,8)
    for a in (4.82,9.49):rod(Z*a,Z*a+X*1.91,.037,MET)
    face(X*.96+Z*7.15,X*1.789,Z*4.6,'105486' if abs(i)>50 else '4a9ed8')
    decal('crest',X*.96+Z*7.685-Y*.02,1.282*X,1.282*Z)
    decal('ct',X*.96+Z*6.075-Y*.02,1.393*X,.573*Z)
   p=e*(141.6 if g%2==0 else 156)+t*i+Z*GROUND
   with at(p,g*pi/2+.092):
    for a in [-3.,0,3.]:
     box(X*a+Z*.246,[2.69,2.85,.49],'909691',CAST)
     box(X*a+Z*.553,[2.347,2.45,.252],'546235',MAT)
     put('_tree',X*a+Z*.366,a,2.8,'899067')
  for j in range(-11,12):
   q=e*(136 if not g%2 else 161)+t*(j*8.68)+Z*(GROUND+.046)
   if abs(j)<2:continue
   for a in [-.3,.3]:
    with at(q+e*a,g*pi/2):box(O,(.35,.887,.038),'86ceff',NEON)
  # pale angular radial paving breaks
  for u in np.linspace(-1,1,16):
   a=rail(g,u,66,GROUND+.017);b=rail(g,u,122,GROUND+.017)
   t0=unit(np.cross(Z,b-a));quad(a-t0*.54,b-t0*.54,b+t0*.54,a+t0*.54,'9c9d9a',PAVE)
  for a in [-99,97]:
   with at(e*(118 if g%2==0 else 133)+t*a+Z*GROUND,g*pi/2):
    box([0,0,1.92],[6.64,11.6,3.84],'364253',GRID)
    box([0,0,3.983],[6.964,12.61,.32],'6caff0',METAL)
    face([3.348,0,1.861],Y*9.74,Z*2.097,'bbcdcf',GLASS)
    decal('mc',[3.41,0,3.33],6.482*Y,Z*.458,m=LIT)
    for k in range(-4,5):box([3.41,k*1.145,1.765],[.12,.128,2.57],DARK,METAL)
 # roof gantry marker lights
 use('roof')
 for g in range(4):
  u=np.linspace(-.98,.98,84);pt=roofat(g,u,1)-Z*.795
  path(pt+side(g)*.147,.097,'6fc6fb',LAMP,5)
  for a in np.linspace(-.91,.91,9):
   b=roofat(g,np.array([a]),.97)[0]
   cyl(b+.4*Z,.095,.32,'fa6038',LAMP,7)

