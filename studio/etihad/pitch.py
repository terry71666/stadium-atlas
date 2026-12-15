from craft import *
from stadium import rail,side,tan,textbar
def goal(s):
 with at(Y*52.5*s,0 if s==1 else pi):
  v1=np.linspace(-3.66,3.66,69)
  for x in (-3.66,3.66):
   rod([x,0,.0],[x,0,2.44],.061,W,METAL,18)
   rod([x*1.13,2.94,0],[x*1.13,2.94,2.98],.043,'43505f',METAL)
   rod([x,0,.033],[x,2.23,.033],.035,W)
   rod([x,1.82,2.44],[x*1.13,2.94,2.98],.009,W)
   for z in np.linspace(.1,2.35,13):ring([x,0,z],.062,.003,'b2c2cc',METAL,12,4)
  rod([-3.73,0,2.44],[3.73,0,2.44],.061,W,METAL,18,True)
  rod([-3.66,2.23,.033],[3.66,2.23,.033],.035,W)
  # slightly sagging mesh surfaces, physical knotted cords
  def weave(P):
   beams(P[:-1].reshape(-1,3),P[1:].reshape(-1,3),.0041,'ffffff',NET,4)
   beams(P[:,:-1].reshape(-1,3),P[:,1:].reshape(-1,3),.0041,'f6feff',NET,4)
  z,x=np.meshgrid(np.linspace(0,1,24),v1,indexing='ij')
  y=(2.22-z*.4)+.135*np.sin(z*pi)*(1-(x/3.66)**2);weave(np.stack([x,y,2.44*z-.128*(1-(x/3.66)**2)*z],2))
  l,x=np.meshgrid(np.linspace(0,1,18),v1,indexing='ij');weave(np.stack([x,l*1.82,2.44-.128*(1-(x/3.66)**2)*l-.095*np.sin(l*pi)],2))
  z,l=np.meshgrid(np.linspace(0,1,24),np.linspace(0,1,18),indexing='ij')
  for a in [-1,1]:weave(np.stack([a*(3.66+.05*np.sin(l*pi)*np.sin(z*pi)),l*(2.22-z*.4),z*2.44],2))
def grass():
 use('field')
 face(O,80*X,120*Y,'ffffff',GRASS,'lines')
 # apron and stadium's sky blue run-off
 for s in (1,-1):
  face([s*41.1,0,-.02],3.5*X,Y*120,'3e779c',RUBBER)
  face([0,s*61.8,-.05],X*86,Y*4.5,'357cac',RUBBER)
  face([s*38.6,0,.013],1.78*X,120*Y,'34716d',RUBBER)
  face([0,s*58.65,.016],X*77,Y*2.72,'245e55',RUBBER)
  for k in [-1,1]:
   a=V(s*34,k*52.5,0)
   rod(a,a+Z*1.54,.016,'f2faec',MAT,12)
   v,u=np.meshgrid(np.linspace(0,1,9),np.linspace(0,1,14),indexing='ij')
   p=np.stack([u*s*.51,u*.105*np.sin(8*u-1.5*v),1.155+.365*v+.046*u*np.cos(u*8.5+v*1.2)],2)
   grid(p+a,'65bcea',STITCH)
   flaguv=np.stack((u,1-v),2)
   flaguv[:,:,0]=.5+(flaguv[:,:,0]-.5)*1.30
   # Keep the crest on the flag face only
   grid(p[:,2:12]+a-Y*.003,'ffffff',INKED,tex='crest')
   cyl(a+Z*1.545,.023,.038,W)
  goal(s)
 # detail lines in the two technical areas and a local pitch crest
 for s in [-1,1]:
  for y in np.arange(2.93,15.42,.67):
   face([-35.4,y*s,.021],X*.072,Y*.384,'eff9f3')
  for y in [2.92,15.37]:
   for x in np.arange(-39,-35.3,.67):face([x,y*s,.021],X*.396,Y*.072,'eff9f3')
 for x in [-35,-34]:
  for y in [-51,-32,9,42]:cyl([x,y,.012],.054,.016,'374a35')
 # electronic ribbons
 for g in range(4):
  u=np.linspace(-1,1,145)
  v=rail(g,u,-1.82,.005)
  if g==2:sets=[v[:52],v[-52:]]
  else:sets=[v]
  for row in sets:
   height=1.06;top=row+Z*height
   ribbon(row,top,'116193',BOARD)
   path(top,.064,INK,MAT,5);path(row+.115*Z,.079,INK,MAT,5)
   for i in range(0,len(row)-8,9):
    label=['etihad','mc','city','puma','okx'][(i//9+g)%5]
    q=row[i+1:i+9]-.068*unit(row[i+1:i+9]*V(1,1,0))
    q=q[::-1]
    grid(np.array([q+.264*Z,q+.879*Z]),'f5ffff',LIT,tex=label)
 for g in (1,3):
  for x0 in [-29,-15,15,29]:
   with at(rail(g,x0/47,-2.8,.05),g*pi/2-pi/2):
    box([0,0,.21],[.9,.51,.42],DARK,METAL)
    rod([0,-.14,.24],[0,-.58,.24],.15,INK,s=12,caps=True)
    orb([0,-.58,.24],[.147,.028,.147],'326583',GLASS)
def race_seat():
 use('_race')
 # bucket seat, bolsters and stitched inset
 box([0,0,.22],[.39,.357,.39],DARK,METAL)
 pillow((0,-.054,.49),(.59,.534,.155),.073,'172e53')
 ang=axis(X,-.142)
 pillow([0,.169,.932],[.594,.185,.975],.087,'1e355e',SEAT,ang)
 pillow([0,.046,.921],[.386,.052,.652],.025,'2b4573',SEAT,ang)
 for x in (-1,1):
  pillow([.232*x,.01,.871],[.128,.245,.674],.061,'213967',SEAT,ang)
  path(curve([x*.244,-.125,.55],[x*.257,-.191,.91],[x*.287,.033,1.12],[x*.152,.032,1.353]),.0055,'839bc0',SEAT,5)
  rod([x*.266,-.14,.493],[x*.266,-.14,.691],.027,'2c3646')
  pillow([x*.273,-.112,.73],[.06,.375,.061],.028,'19273c',SEAT,s=2)
 pillow([0,.18,1.30],[.41,.204,.265],.088,'203660',SEAT,ang)
 decal('crest',[0,.007,1.001],X*.179,(Z+Y*.14)*.179)
 decal('puma',[0,.063,1.32],X*.153,(Z+Y*.14)*.047,m=LIT)
def benches():
 race_seat();use('bench')
 with at([-39.18,0,.003],pi/2):
  face([0,1.04,.027],X*36.1,Y*5.83,'224d81',CARPET)
  decal('crest',[0,.075,.033],-X*3.51,-Y*3.51)
  for s in (-1,1):
   for tier in range(2):
    base=tier*.372
    box([s*9.68,1.175+tier*1.2,base-.075],[13.1,1.464,.20],'1a3962',CARPET)
    for j in range(16):
     x=s*(4.028+j*.709+(1.04 if j>=8 else 0))
     put('_race',[x,1.103+tier*1.24,base+.02],c='ffffff')
    for x in [3.114,9.85,16.384]:
     for h in [0,1]:
      y=.525+tier*1.2+h*.6
      box([x*s,y,base-.12+h*.186],[.772,.62,.312],'285080',CARPET)
      box([x*s,y-.266,base+.041+h*.186],[.76,.092,.018],'f3cf42')
     if tier==1:decal('city',[x*s,.526+1.2-.314,base-.034],s*.6*X if s>0 else X*.6,Z*.098)
    for x in [3.61,9.27,10.36,15.72]:
     rod([s*x,.416,.07],[s*x,.416,1.245],.023,MET)
     rod([s*x,.416,1.245],[s*x,3.04,2.2],.026,MET)
     rod([s*x,3.04,.712],[s*x,3.04,2.2],.026,MET)
   box([s*9.793,3.084,1.3],[14.34,.25,2.575],'172d4d')
   for i in range(9):
    p=V(s*(3.63+i*1.512),2.941,2.19)
    if i%3==0:decal('crest',p,X*.38,Z*.38)
    else:decal('etihad' if i%3==1 else 'mc',p,X*1.12,Z*.16)
   # tunnel side balustrades
   box([s*2.84,2,.75],[.15,3.4,1.51],'183659',METAL)
   decal('crest',[s*2.752,1.91,.831],-s*Y*.91,Z*.91)
   rod([s*2.84,.28,1.5],[s*2.84,4.04,1.5],.047,MET)
  # west tunnel portal, framed shot through to pitch
  for s in [-1,1]:
   box([s*2.966,5.69,1.79],[.5,5.4,3.65],'172432',METAL)
   box([s*2.782,3.28,2.016],[.139,.27,3.93],'182b43',METAL)
   box([s*2.692,3.41,1.855],[.043,.07,3.5],'c2edff',LAMP)
  box([0,5.99,3.777],[6.38,5.83,.464],'173252')
  box([0,3.021,3.51],[6.66,.353,.586],'102b42',METAL)
  decal('etstad',[0,2.838,3.497],5.26*X,.422*Z,m=LIT)
  face([0,12.685,.003],X*5.57,Y*18.72,'16344f',CARPET)
  # sightline stays open to the interior
  for i in range(2):
   for x in [-2.45,2.45]:box([x,4.6+i*1.66,2.987],[.06,1.6,.06],'c5edff',LAMP)
def build():
 grass();benches()

