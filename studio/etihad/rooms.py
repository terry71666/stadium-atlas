from craft import *
from art import KITS
jerseyBlue='67b3ea';NAVY='10284a';RADIUS=4.86;ANG=.292
def angle(i):return (9-i)*ANG
def jersey(i):
 num,printname,_,_=KITS[i]
 rng=np.random.default_rng(num);p0=rng.random()*T
 nx=37
 # patterned over two draped, stitched surfaces; shoulders stretched over individual hangers
 def cloth(u,v,rev=False):
  w=(.259+.011*np.cos(v*5.21)+.011*np.exp(-((v-.75)/.132)**2))
  x=u*w+.008*np.sin((1-v)*6+p0)*(1-v)
  top=.055*(u**2)+.039*np.exp(-(u/.275)**4)
  z=1.38+v*.855-v*top+.012*np.sin(p0+u*5.65)*(1-v)**5-.0065*np.cos(u*10.34+v*2.12)*(1-v)
  f=(.014*np.sin(u*10.7+1.84*v+p0)+.009*np.sin(u*16.43-v*3.8)+.0025*np.cos(25.8*u+3.58*v))*(1.-.61*v)*(.47+.65*u*u)
  f+=.007*np.sin(31*v+9*u+p0)*np.exp(-((v-.735)/.154)**2)*np.abs(u)
  y=-.12-.047*np.sqrt(np.maximum(0,1-u*u))+f-.025*v
  if rev:y=-.092+.025*np.sqrt(np.maximum(0,1-u*u))+f-.019*v
  return np.stack((x,y,z),axis=-1)
 def tint(v):
  return np.clip((rgb('83c9f1')+(rgb('579fda')-rgb('83c9f1'))*v[...,None])*(.91+.091*v[...,None]),0,1)
 v,u=np.meshgrid(np.linspace(0,1,33),np.linspace(-1,1,nx),indexing='ij');pp=cloth(u,v);qq=cloth(u,v,True)
 grid(pp,tint(v),CLOTH)
 grid(qq,tint(v)*.86,CLOTH,True)
 for d in [0,-1]:
  ribbon(pp[:,d,:],qq[:,d,:],jerseyBlue,CLOTH)
 ribbon(pp[-1],qq[-1],jerseyBlue,CLOTH)
 path(pp[0]-Y*.0009,.0027,'a4d1ed',CLOTH,4)
 path(pp[1]-Y*.0009,.00116,'7db4df',CLOTH,4)
 # raised white print follows every bend of the cloth
 grid(pp-Y*.002,'ffffff',INKED,tex='name'+str(num))
 for s in (-1,1):
  # sleeve tubes flare over the hanger
  a=np.linspace(0,T,19);l=np.array([0,.16,.42,.67,.88,.89,1.])
  arm=V(.174*s,-.014,-.324)
  ae=unit(V(.324*s,0,.174))
  ctr=V(.191*s,-.079,2.132)+l[:,None]*arm
  ctr[:,0]+=.021*np.sin(l*pi)*s
  ps=ctr[:,None]+(.116-.021*l[:,None,None])*np.cos(a)[None,:,None]*ae+.047*np.sin(a)[None,:,None]*Y
  ps[:,:,1]+=.007*np.cos(a*4.2+l[:,None]*2.36)
  grid(ps[:5],jerseyBlue,CLOTH);grid(ps[4:],'f1f5f6',CLOTH)
  grid(np.stack([ps[-1],.89*ps[-1]+.11*ctr[-1]]),'cfdce2',CLOTH)
  path(ps[-2],.0021,'cee6ef',CLOTH,5)
  if s<0:
   for j in range(2):
    for k in range(4):
     point=V(-.313,-.148,2.00)+ae*(.025*(k-1.53)+j*.013)+arm*.095*j
     face(point,ae*.016,unit(arm)*.016,'f2f8fe',CLOTH)
  # contrasting underarm inserts
  strip=pp[:,0 if s<0 else -1]
  ribbon(strip[3:21]+X*.0005*s-Y*.002,strip[3:21]-X*s*np.linspace(.004,.023,18)[:,None]-Y*.016,'e9f9ff',CLOTH)
  rod([0,-.122,2.245],[.228*s,-.127,2.153],.0083,MET,s=9)
  rod([.228*s,-.127,2.153],[0,-.122,2.117],.0066,MET,s=9)
 # bound neck, hook and hardware
 t=np.linspace(-1,1,19)
 p=cloth(.344*t,t*0+1)-Y*.003
 ribbon(p,p+.027*Z+.008*Y,'f7f8fb',CLOTH)
 path(p-.003*Z,.002,'f1faff',CLOTH,5)
 arc=np.linspace(-pi*.5,pi*.92,19)
 path([V(.031*cos(a),-.12,2.281+.035*sin(a)) for a in arc],.0057,'959ea4',METAL)
 rod([0,.005,2.281],[0,-.135,2.281],.011,'4c5561',METAL,12,True)
 box([0,-.021,1.365],[.032,.053,.265],'7e8282',METAL)
 # individual perforated boot shelf
 if i%3!=0:
  shCol=['d1ed43','f3ede3','14293a','f48557','6bd9e0','f6f8fa'][i%6]
  for s in [-1,1]:
   with at((.26+s*.078,-.238,.172),.133*s):
    orb([0,-.041,.019],[.066,.140,.055],shCol,SEAT,12,7)
    orb([0,.027,.050],[.059,.076,.077],shCol,SEAT,12,7)
    orb([0,.037,.114],[.036,.044,.024],INK,SEAT,12,6)
    orb([0,-.035,-.008],[.067,.145,.021],'252831',RUBBER,12,5)
    for q in [-.08,-.06,-.04,-.02]:
     rod([-.031,q,.105+q*.45],[.031,q,.105+q*.45],.003,W,SEAT,5)
def locker():
 use('locker')
 a=np.linspace(0,T,185);ps=np.stack((np.cos(a),np.sin(a),a*0),1)
 cyl([0,0,-.05],5.11,.1,'bebcb7',RUBBER,144)
 for a1,a2 in [(3.41,3.56),(3.68,3.81)]:ribbon(ps*a1+.004*Z,ps*a2+.004*Z,'343638',RUBBER)
 decal('etched',[0,0,.005],X*3.16,Y*3.16,'333537',INKED)
 # double ring ceiling
 cyl([0,0,3.68],5.27,.164,'e8edf2',MAT,128)
 cyl([0,0,3.424],3.16,.215,'ebebea',MAT,124)
 ring([0,0,3.459],3.183,.058,'d9f2ff',NEON,144,8)
 cyl([0,0,3.65],3.57,.122,'dbf5ff',LAMP,128)
 for t in np.arange(14)*T/14:
  cp=dr(t)*2.58+Z*3.31
  cyl(cp,.341,.019,'7a7b7b',METAL,36)
  ring(cp,.338,.012,'bdbdbc',METAL,36)
  for j in range(3):ring(cp-.011*Z,.072*j+.11,.0033,'a9aaab',METAL,32,4)
  if t<4.78:
   cyl(dr(t*1.4)*1.83+Z*3.305,.093,.029,'b6b7ae',METAL,18)
   cyl(dr(t*1.4)*1.83+Z*3.285,.071,.019,'fff7df',LAMP,20)
 hud=ps*4.502
 ribbon(hud+Z*2.866,hud+Z*3.341,'449cdb',MAT)
 ribbon(ps*5.03+2.848*Z,hud+2.848*Z,'e9edf0',MAT)
 ribbon(hud+Z*3.34,ps*5.1+Z*3.559,'ecf6fc',MAT)
 for z in (2.852,3.352):ring(Z*z,4.5,.016,'afd7f6',LAMP,144)
 phrase='SOME ARE BORN HERE, SOME DRAWN HERE BUT WE ALL CALL IT HOME'
 title=txt(phrase,3732,95,'reg')
 for t in [0,pi]:
  a=t+np.linspace(1.347,-1.347,129)
  points=np.stack([-np.sin(a),np.cos(a),a*0],1)*4.486
  grid(np.array([points+Z*2.93,points+Z*3.255]),W,LIT,tex=title)
  decal('crest',dr(t)*4.482+Z*3.097,-tp(t)*.394,Z*.394)
 # 18 display bays, individual shirt profile and seat
 for i in range(len(KITS)):
  a=angle(i)
  with at(turn(a)@Y*RADIUS,a):
   w=math.tan(ANG/2)*RADIUS*2
   box((0,.074,1.42),(w,.151,2.845),'e2e2df',MAT)
   box((0,-.006,2.47),(w-.01,.013,.006),'8d9192',MAT)
   box((0,-.007,1.125),(w-.013,.016,.006),'939694',MAT)
   box((-w*.499,-.01,1.405),(.009,.02,2.822),'879098',MAT)
   box((0,-.016,1.079),(.235,.029,.017),SLATE,METAL)
   nm=KITS[i][1]
   decal(txt(nm,max(136,46*len(nm)),67,'reg'),(0,-.017,2.62),X*min(1.16,.073*len(nm)),.092*Z,'122131')
   cyl([0,-.224,2.838],.096,.028,MET,METAL,18)
   cyl([0,-.224,2.823],.077,.01,'fff3db',LAMP,18)
   # shirt-shaped graded contact shadow on lacquered panels
   jersey(i)
   box((0,-.291,.095),(w*.94,.564,.069),'767a7c',METAL)
   box((0,-.293,.385),(w*.948,.569,.055),'e9e8e5',MAT)
   box((w*.459,-.255,.23),(.051,.538,.36),'d6d7d8',MAT,.13)
   box((0,.004,.234),(w*.944,.071,.278),'383b42',MAT)
   pillow((0,-.296,.459),(w*.864,.553,.109),.044,'142f53',SEAT,s=2)
   for b in (-1,1):
    pillow((b*.209,-.078,.776),(.402,.121,.362),.048,'142e50',SEAT,s=2)
    rod([b*w*.418,-.521,.451],[b*w*.418,-.051,.451],.061,'0d2542',SEAT,12,True)
    rod([b*w*.418,-.55,.451],[b*w*.418,-.528,.451],.03,SLATE,METAL,10,True)
 # wall between lockers and the room exit
 for a in np.linspace(-.363,.67,12):
  with at(turn(a)@(-Y*4.927),a+pi):
   box([0,.05,1.399],[.499,.1,2.818],'c1c8cc')
 with at(turn(.146)@(-Y*4.809),pi+.146):
  box([0,-.04,1.31],[2.12,.147,2.609],'38444e',METAL)
  for s in [-1,1]:
   box([s*.514,-.121,1.287],[1.012,.041,2.56],'eceeef')
   rod([s*.112,-.17,.827],[s*.112,-.17,1.382],.023,MET)
  decal('crest',[0,-.158,1.89],.599*X,.599*Z)
def press():
 use('press')
 box([0,0,-.07],[15,16,.14],'5a646e',CARPET)
 box([0,0,4.07],[15,16,.193],'d2d4d5',MAT)
 for s in (-1,1):
  box([0,s*7.44,1.996],[14.8,.16,4],'e9eaec',MAT)
  box([s*7.28,0,1.99],[.151,15,4],'e1e0e0',MAT)
 for i in range(-6,7):
  for y in np.arange(-6,7,1.65):
   box([i,y,3.947],[.984,1.625,.06],'ecebea',MAT)
   if i%3==0 and int(y+7)%3!=1:box([i,y,3.907],[.617,.62,.05],'fffdf7',LAMP)
 box([0,5.04,.107],[13,4.82,.217],'9c9da1',CARPET)
 box([0,6.31,1.987],[13.4,.47,3.82],NAVY,MAT)
 decal('pressboard',[-1,6.061,1.821],9.547*X,2.721*Z,m=IMG)
 decal('crest',[4.924,6.027,2.356],1.11*X,1.11*Z)
 decal('mc',[4.924,6.02,1.499],2.59*X,.208*Z)
 box([-.531,4.15,.712],[8.88,.962,1.032],'83c7f0')
 box([-.531,4.13,1.241],[9.05,1.012,.052],'eff7fb',METAL)
 box([-.53,3.457,.682],[8.93,.422,1.013],'6eb6e4')
 decal('crest',[-.5,3.232,.692],.606*X,.606*Z)
 decal('mc',[-.501,3.221,.331],1.23*X,.09*Z)
 for x in (-3.1,-.5,2.1):
  pillow([x,5.012,1.365],[.736,.184,.852],.087,'152639',SEAT)
  decal('etched',[x,4.914,1.664],.142*X,.142*Z,'789fb2')
  box([x,3.92,1.316],[.214,.175,.095],'15191d',RUBBER)
  path(curve([x,3.91,1.34],[x,3.839,1.74],[x,4.07,1.675],[x,4.289,1.68]),.011,INK)
  rod([x,4.234,1.68],[x,4.37,1.68],.036,'232836',RUBBER,12,True)
  cyl([x+.623,4.196,1.419],.046,.293,'739caf',GLASS,16)
  cyl([x+.623,4.196,1.58],.034,.03,BLUE)
  cyl([x+.623,4.196,1.409],.047,.117,'467cac')
  pillow([x-.58,3.91,1.391],[.704,.05,.216],.023,NAVY)
  decal('mc',[x-.58,3.88,1.414],.621*X,.052*Z)
 # side screens and permanent camera
 for s in [-1,1]:
  with at([s*7.129,2.395,2.31],-s*pi/2):
   box(O,[3.248,.151,1.927],'152233')
   decal('big',[0,-.079,0],3.15*X,1.8*Z,m=SCREEN)
 for j in range(7):
  y=.884-1.18*j
  box([0,y,.081*j-.042],[14,1.21,.092],'48545f',CARPET)
  for s in [-1,1]:
   box([s*3.484,y+.371,.79+j*.081],[5.048,.388,.066],'eff5fe',MAT)
   for i in range(7):
    p=V((1.289+i*.713)*s,y-.114,j*.081)
    with at(p):
     box([0,0,.221],[.14,.18,.44],DARK,METAL)
     pillow([0,0,.487],[.606,.525,.126],.051,'315a82',SEAT,s=2)
     pillow([0,-.235,.821],[.609,.136,.523],.063,'426b96',SEAT,s=2)
     decal('etched',[0,-.308,.922],X*.153,Z*.153)
     box([0,.483,.91],[.19,.09,.163],'233243')


def tunnel():
 use('tunnel')
 # stadium space, tunnel axis along +X, club windows parallel at +/-1.865
 box([-49.1,0,.041],[19.76,5.422,.034],'1b2b3e',CARPET)
 box([-52.701,0,3.368],[12.62,5.4,.2],'465568',METAL)
 box([-58.651,0,1.61],[.221,5.4,3.5],NAVY,MAT)
 decal('crest',[-58.526,0,1.87],Y*1.123,Z*1.123)
 decal('mc',[-58.513,0,1.03],Y*2.06,Z*.178,m=LIT)
 cyl([-51.053,0,.065],1.33,.014,'1a1e28',CARPET,72)
 decal('etched',[-51.053,0,.076],-Y*2.63,X*2.63,m=LIT)
 for s in [-1,1]:
  box([-53.817,s*1.895,1.626],[9.64,.075,3.277],'3d6182',GLASS)
  for z in [.1,3.189]:
   box([-53.8,s*1.85,z],[9.57,.075,.075],'937a57',METAL)
  box([-53.8,s*1.746,3.177],[9.57,.105,.071],'ffe7bf',NEON)
  for x in np.linspace(-58.55,-49,7):
   box([x,1.846*s,1.611],[.021,.027,3.179],'826f51',METAL)
  for x in np.linspace(-58.55,-49,25):rod([x,1.839*s,1.176],[x,1.834*s,1.176],.021,'aac7da',MAT,6,True)
  # bright portals to retractable tunnel
  box([-48.926,s*2.157,1.648],[.254,.77,3.283],'e2ebf3',METAL)
  box([-48.779,s*2.025,1.633],[.088,.12,3.143],'c4f6ff',NEON)
  box([-48.895,s*1.79,1.621],[.136,.083,3.169],'494a4b',METAL)
  for y in [1.18,1.546]:box([-45.79,y*s,3.02],[6.52,.051,.028],'e2f9ff',NEON)
  for i in range(9):
   x=-48.69+i*.701
   y=1.88*s
   box([x+.34,y,1.574],[.704,.046,3.072],'14457a',METAL)
   rod([x,y-.081*s,.108],[x,y-.081*s,3.022],.044,MET,METAL,8)
   rod([x,y,.082],[x+.696,y,3.113],.032,'bcd5e3',METAL,6)
   for v in [0,1]:
    z=.167+v*1.434
    rod([x,y-.105*s,z],[x+.679,y-.105*s,z+1.423],.032,'d8e2ed',METAL,8)
    rod([x,y-.139*s,z+1.423],[x+.679,y-.139*s,z],.026,'a8dfff',LAMP,8)
    rod([x+.344,y-.155*s,z+.69],[x+.344,y-.191*s,z+.69],.066,'303f48',METAL,8,True)
   rod([x,y,2.915],[x,0,3.209],.034,'4c7490',METAL,6)
   box([x+.342,y*.499,3.248],[.726,1.93,.097],'285580',MAT)
  box([-42.433,s*1.883,1.656],[.236,.144,3.28],DARK,METAL)
  for v in [-53,-50]:cyl([v,1.105*s,3.24],.114,.05,'fff4dc',LAMP,16)
 box([-48.887,0,3.106],[.158,3.643,.214],'1d3654')
 decal(txt('93:20',174,54,'din'),[-48.97,0,3.093],-Y*.532,Z*.147,'8de7ff',LIT)
 use('club')
 for s in [-1,1]:
  # two private seating areas looking into the glass tunnel
  with at([-53.71,6.36*s,0],0 if s==1 else pi):
   box([0,0,0],[9,11.4,.12],'282738',CARPET)
   box([0,0,3.868],[9,11.4,.18],'45404a',OAK)
   box([4.416,0,1.933],[.15,11.4,3.84],'5d4336',OAK)
   box([-4.416,0,1.933],[.15,11.4,3.84],'243246',OAK)
   for i in range(-10,11):
    x=i*.385
    box([x,0,3.747],[.17,11.16,.224],'8d5c3c',OAK)
   box([0,5.489,1.936],[8.91,.15,3.89],'162334',MAT)
   decal('tt',[0,5.397,2.08],X*3.877,Z*.354,'ffe4b3',LIT)
   decal('crest',[0,5.396,2.851],X*.771,Z*.771,m=LIT)
   box([0,4.317,.605],[7.074,.918,1.2],'354456',METAL)
   box([0,4.289,1.255],[7.23,1.01,.122],'cc9974',OAK)
   box([0,3.821,1.138],[7,.05,.052],'f5c475',LAMP)
   for k in np.arange(-3.42,3.43,.154):box([k,3.843,.647],[.049,.064,.886],'bc8759',METAL)
   for j in [-2.5,0,2.5]:
    for y in (-2.63,.51):
     with at([j,y,.052]):
      cyl([0,0,.38],.107,.71,'c28a5d',METAL,18)
      cyl([0,0,.746],.721,.074,'805339',OAK)
      for v in [-.683,.683,2.459,3.825]:
       a=dr(v);p=a*.927;turn0=v+pi/2
       with at(p,turn0):
        pillow([0,.015,.479],[.543,.524,.104],.048,'3c6780',SEAT,s=2)
        pillow([0,-.211,.758],[.557,.116,.477],.057,'48788e',SEAT,s=2)
        for l in (-1,1):
         for v1 in (-1,1):rod([l*.215,v1*.206,0],[l*.17,v1*.166,.46],.026,'ad8352',METAL,6)
       cyl(.478*a+.788*Z,.161,.024,'ebede7',MAT,18)
       ring(.478*a+.803*Z,.151,.005,'d5a877',METAL,18)
       rod(.316*a+.793*Z,.316*a+.996*Z,.007,MET)
       orb(.316*a+1.031*Z,(.052,.052,.081),'91a2aa',GLASS,10,5)
      lift=.704 if j==0 else .234
      rod([0,0,2.46+lift],[0,0,3.78],.013,INK)
      lathe(Z*lift,[(.41,2.261),(.34,2.36),(.14,2.477),(.06,2.501)],'b6885d',METAL,24)
      orb([0,0,2.253+lift],[.148,.148,.119],'ffce81',LAMP,14)
def build():
 locker();press();tunnel()

