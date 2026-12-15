# Shankly Gates, northeast corner facing the approach to the Sir Kenny Dalglish Stand.
axis(0,1,(87,53.7,0))
black='1c1d23'; gold='e9c168'; jet='282931'; wash='aa6751'
flat(0,-3,-.008,46,44,'646068',16)
# The services elevation is visible through the ironwork.
box(1.0,7.62,6.3,28,.44,12.64,'818696',14)
box(.1,6.8,1.54,12,.53,3.12,'21252d',14)
for j in range(182):
 xx=-12+j*.145
 box(xx,7.35,7.81,.056,.134,9.89,'acb4b9',14)
for j in range(11):
 xx=-5.5+1.1*j
 box(xx,6.54,1.55,.056,.09,3.08,'8e929a',12)
 box(xx+.5,6.55,2.22,.952,.089,1.15,'554c48',13)
box(0,6.92,3.17,13,1.84,.21,'353947',12)
for s in (-1,1):
 x=4.32*s
 box(x,0,1.913,.93,.97,3.826,'ae6249',11)
 box(x,0,3.862,1.04,1.1,.124,'bfbab2',12)
 box(x,0,3.934,1.112,1.14,.048,black,12)
 box(x,0,.143,1.014,1.06,.286,'766968',12)
 for z in [.265,3.69]:box(x,0,z,1.001,1.03,.082,'c5b8a8',12)
 box(x,-.532,3.459,.419,.243,.41,jet,12)
 box(x,-.666,3.431,.332,.045,.272,'ffe7bd',15)
 for dz in [3.322,3.455,3.569]:box(x,-.703,dz,.365,.047,.015,black,12)
 for q in [-1,1]:box(x+.144*q,-.718,3.451,.012,.054,.278,black,12)
 ball(x,-.547,2.411,.264,.065,.302,black,12,12)
 for i in range(2):
  pipe((x-.12,-.621,2.34+i*.142),(x+.12,-.621,2.34+i*.142),.008,gold,6,12)
 sculpt(ironbird(),x,-.629,2.416,.080,.126,gold,.018,12)
 box(s*8.11,1.73,2.93,6.81,.744,5.87,'844437',11)
 for j in range(3):
  xx=s*(5.54+j*1.17)
  box(xx,1.32,2.92,.78,.12,1.9,'1c2731',12)
  box(xx,1.236,2.92,.64,.12,1.76,'646167',13)
  box(xx,1.133,2.82,.66,.028,.045,black,12)
 # outer sideleaves
 for narrow in [.035,.551,3.807]:
  box(narrow*s,0,1.548,.078,.118,3.068,black,12)
 for j in range(16):
  a=(.595+j*.2128)*s
  box(a,.004,1.61,.027,.032,2.91,jet,12)
  for z in [.36,2.801]:
   box(a,0,z,.042,.06,.047,black,12)
 for z,hh in [(3.048,.061),(2.783,.054),(1.082,.052),(.841,.059),(.118,.058)]:
  box(s*1.942,.001,z,3.853,.084,hh,black,12)
 for z in (2.924,.973):
  for k in range(16):
   x=s*(.586+(k+.5)*.212)
   curl(x,-.018,z,.114,pi,-s,.942,.012,jet)
 for j in range(6):
  a=.298*s;z=.322+j*.447
  for k in [-1,1]:
   curl(a+.103*k,-.015,z,.137,-pi/2,k,.936,.016,jet)
   sweep(bend([(a,-.023,z-.21),(a+.219*k,-.021,z-.05),(a,-.021,z+.173),(a,-.021,z+.248)],10),.011,jet)
 box(.099*s,-.092,1.24,.137,.133,.24,jet,12)
 hexbolt(.1*s,-.176,1.237,.052,gold)
# The floating header bridges both masonry piers.
for x in [-3.64,3.64]:box(x,0,4.237,.052,.097,.6,black,12)
box(0,-.008,3.99,9.43,.154,.082,black,12)
box(0,-.008,4.487,7.38,.137,.073,black,12)
letters('YOU’LL NEVER WALK ALONE',0,-.069,4.228,.368,7.125,gold,'times',.058,12,6,True)
for s in [-1,1]:
 for i in range(6):
  x=s*(i+.1)*.607
  box(x,0,4.020,.12,.192,.06,black,12)
  hexbolt(x,-.101,4.025,.017)
 # ornate iron scrolls, Scottish saltires, gilt leaves and central shield
 for pos,z,rad,rot,direc in [(.239,4.966,.292,1.24,-1),(.746,4.711,.227,-pi*.5,1),(1.122,4.815,.322,-pi*.46,1),(1.637,4.77,.304,-pi*.28,-1),(1.969,4.65,.185,-pi*.5,1),(2.181,4.654,.163,-pi*.5,-1),(2.49,4.683,.158,-pi*.4,1),(3.162,4.69,.21,-pi*.5,-1),(3.460,4.609,.116,-pi*.5,1),(3.85,4.241,.221,-pi*.7,1),(4.161,4.194,.187,-pi*.45,-1),(4.518,4.095,.108,-pi*.54,1)]:
  curl(pos*s,0,z,rad,rot if s>0 else pi-rot,s*direc,1.18,.023 if rad>.27 else .017,black)
 for dx in [.301,.32]:
  sweep([(s*(.32+dx*cos(t)),0,4.857+.348*sin(t)) for t in np.linspace(-pi,pi,29)],.018,black,6)
 for j in [-1,1]:pipe((s*(.32-.198*j),-.002,4.609),(s*(.32+.198*j),-.002,5.087),.021,'34363a',6,12)
 for x,h in [(1.40,.417),(2.712,.411)]:
  sweep(bend([(x*s,0,4.518),((x-.29)*s,0,4.722),((x-.046)*s,0,4.785),((x-.12)*s,0,4.518+h)]),.024,jet)
  sweep(bend([(x*s,0,4.518),((x+.29)*s,0,4.722),((x+.046)*s,0,4.785),((x+.12)*s,0,4.518+h)]),.024,jet)
  box(x*s,0,4.942,.396,.07,.032,black,12);quatrefoil(x*s,0,5.021,.102,jet)
 for x0,z0,r0,dir0 in [(1.01,5.311,.74,-1),(1.11,4.982,.482,1),(4.06,4.458,.398,1)]:
  curve=bend([((x0+r0*.79)*s,-.035,z0-r0*.52),((x0+r0*.36)*s,-.035,z0+r0*.22),((x0-r0*.48)*s,-.035,z0+r0*.3),((x0-r0*.58)*s,-.035,z0-r0*.34)])
  sweep(curve,.033,gold,6)
  for j in range(1,16,3):
   x,y,z=curve[j]
   for q in [-1,1]:
    w=.084
    sweep(bend([(x,y,z),(x+w*.72*s,y,z+q*w),(x-w*.72*s,y,z+q*w*1.34),(x-.117*s,y,z+q*w*2.)],9),lambda t:.045*(1.-t*.972),gold,5)
  sweep(bend([curve[-1],((x0-r0*.76)*s,-.028,z0-.18),((x0-r0*.72)*s,-.021,z0+.057)]),.018,jet)
 # spear detailing 
 pipe((s*.047,0,4.504),(s*.047,0,5.682),.036,black,8,12)
 for t in [4.582,5.36,5.529]:
  pipe((0,0,t),(0,0,t+.071),.099,black,8,12)
def shield(edge):
 return [(-.025*edge,-.432*edge),(-.203*edge,-.305*edge),(-.326*edge,-.114*edge),(-.348*edge,.171*edge),(-.276*edge,.366*edge),(-.147*edge,.277*edge),(0,.321*edge),(.147*edge,.277*edge),(.276*edge,.366*edge),(.348*edge,.171*edge),(.326*edge,-.114*edge),(.203*edge,-.305*edge),(.025*edge,-.432*edge)]
for k,(size,c) in enumerate([(1.02,black),(.928,gold),(.86,'e6e2e2')]):
 profile(0,-.065-k*.022,5.763,shield(size),c,.039)
sculpt(ironbird(),0,-.140,5.747,.351,.478,'ab1022',.04,12,esp=2.)
quatrefoil(0,0,6.151,.141,gold)
ball(0,-.019,6.181,.042,.043,.042,'e7cc73',10,12)
axis()
commit('Shankly Gates')
