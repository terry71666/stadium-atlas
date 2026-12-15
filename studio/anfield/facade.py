# Main Stand's brick piers, full shield, hospitality bays and lit stair towers
axis(0,-1,(-97.,0,0))
clay='a95837';steelgrey='53515a';stone='999693';frame='262d37'
def conduit(a,b,r=.074,c=steelgrey):pipe(a,b,r,c,7,12)
# Cast monochrome shield with relief cutout and dark backing.
srcmark=decal_region('crest')
plate=srcmark.getchannel('A')
porcelain=Image.fromarray((np.asarray(srcmark.convert('L'))>178).astype(np.uint8)*255)
porcelain=Image.fromarray(np.minimum(np.asarray(porcelain),np.asarray(plate)))
for s in [-1,1]:
 box(49.94*s,.2,16.858,15.18,.63,33.718,clay,11)
 box(64.19*s,.22,16.813,10.66,.62,33.61,clay,11)
 box(72.3*s,.199,16.63,3.62,.638,33.268,clay,11)
 for x,span in [(41.494,1.57),(58.248,1.38),(70.037,1.09)]:
  xx=s*x
  box(xx,.526,16.736,span,.44,33.471,frame,12)
  for kk in range(12):
   z0=1.5+kk*2.7
   box(xx,.2,z0,span-.29,.151,2.51,('767775' if kk%2 else 'dadcd9'),13)
   box(xx,.117,z0+1.094,span-.32,.05,.069,'feffe7',15)
   box(xx,.143,z0-1.23,span-.3,.094,.066,'353536',12)
   if kk%2==0:
    for dz in (0,.42):conduit((xx-.56,.079,z0-.86+dz),(xx+.56,.079,z0+.611+dz),.038,'4b4b49')
   if kk%2==1:box(xx,.097,z0+.267,span-.27,.12,.709,'2f2a2f',12)
  box(xx,-.036,16.5,.067,.13,33.,'3d3331',12)
 for x in [42.33,57.484,59.061,69.458]:
  box(x*s,-.08,16.814,.088,.17,33.593,'744332',12)
 for x in [42.73,56.83]:
  box(x*s,-.112,17.382,.076,.061,31.06,'773a2a',11)
 for zz in [7.37,7.53,31.87,32.28]:
  box(49.934*s,-.149,zz,15.14,.138,.119,'884630',11)
 for x in [46.,49.92,53.84]:
  box(x*s,-.87,7.21,.558,.529,.383,'403d3e',12)
  box(x*s,-.87,7.408,.456,.366,.06,'ffe6b0',15)
 for y0,c0,h,k in [(-.301,'573935',.236,12),(-.379,'fff1d6',.09,17)]:
  sculpt(plate if k==12 else porcelain,s*49.94,y0,20.715,7.89,10.504,c0,h,k,esp=1.29)
 box(s*74,3.77,16.6,.73,7.26,33.18,'94482e',11)
# Ground-level entrance glazing and canopy.
box(0,1.59,16.411,82.6,1.02,32.74,'441822',12)
for i in range(-4,4):
 x=(i+.5)*10.12
 box(x,.645,17.18,9.44,.07,29.292,'221b20',12)
 for k in range(5):
  xx=x+(k-2)*1.807
  for level in range(6):
   zz=3.57+4.719*level
   bcol=['964838','711a1a','cb4635','cd2e28','db392b','640815'][level]
   if i in [-4,3] and level in [3,4]:bcol=['b82238','de4e42'][level-3]
   box(xx,.384,zz,1.795,.065,4.693,bcol,13)
   # window perimeter, slim spandrels and lit horizontal bars
   box(xx-.903,.29,zz,.058,.133,4.72,frame,12)
   box(xx,.299,zz-1.006,1.794,.097,.058,'292631',12)
   box(xx,.29,zz+1.203,1.799,.099,.069,'362729',12)
   box(xx,.198,zz-2.135,1.81,.21,.409,'33262b',12)
   if level in [2,3,4] and (i+k*4+level)%3!=0:
    box(xx,.302,zz+1.65,1.362,.11,.062,'ffbf70' if level!=2 else 'ff7350',15)
   if level==1:
    for j in [-.68,.68]:box(xx+j,.272,zz-1.416,.027,.078,.639,'eac599',12)
 for level in range(6):
  zz=3.57+4.719*level
  box(x,.105,zz-2.037,9.076,.339,.591,'422c2e',12)
  box(x,.059,zz-1.78,9.04,.422,.054,'453836',12)
 for k in range(5):
  xx=x+(k-2)*1.805
  box(xx,.146,29.471,1.782,.184,2.612,'b24e29',13)
  for a in [0,.29,.52]:box(xx,.011,30.196+a,1.486,.082,.058,'ffc073',15)
  box(xx+.883,-.073,29.571,.066,.24,2.855,frame,12)
 box(x,.063,31.84,9.17,.522,1.94,'423538',12)
for j in range(-4,5):
 xx=j*10.12
 box(xx,.117,16.741,1.6,1.19,33.482,'ad553b',11)
 for d in [-1,1]:box(xx+.791*d,-.45,16.303,.084,.09,32.6,'8a442e',11)
 box(xx,-.593,14.46,.38,.24,.296,'d7aa72',15)
 box(xx,-.59,14.64,.59,.39,.14,'3e3939',12)
for j in range(-12,13):
 xx=j*5.85
 # Structural steel and exposed soffit above the red-brick curtain wall
 box(xx,2.768,33.47,.263,7.74,.646,'524f50',12)
 conduit((xx,1.626,33.564),(xx,-2.442,40.599),.186,'918d85')
 conduit((xx,.4,33.566),(xx,4.368,40.493),.146,'767673')
 box(xx,.021,36.776,.234,.597,7.341,'4a494a',12)
 for q in [-1,1]:box(xx+.139*q,.021,36.776,.075,.641,7.341,'535052',12)
 box(xx,-.953,40.664,.15,10.815,.384,'5a5956',12)
 for z in [34.18,35.37,38.28,39.616]:
  conduit((xx,.727,z),(xx+5.85,.727,z),.06,'464342')
 box(xx,4.47,36.81,5.845,.365,6.85,'313032',14)
 box(xx,-4.485,39.908,.14,1.18,.11,'f8e8d7',15)
for i in range(36):
 y0=-6.35+.29*i
 box(0,y0,40.93,149.32,.273,.167,'b3aea4',12)
box(0,-6.276,42.01,149.5,.426,2.782,'848486',14)
for z in [40.545,43.455]:box(0,-6.353,z,149.7,.539,.147,'bfbcb5',12)
for i in range(-41,42):box(i*1.8,-6.508,42.041,.027,.052,2.697,'505353',12)
for s in [-1,1]:
 box(s*74.49,-.31,42.011,.44,12.37,2.824,'918f8e',14)
 box(s*74.4,-.497,41.,.614,12.77,.149,'a9a8a5',12)
# Pier and stair assembly, with tubular guardrail and step lighting.
box(0,-4.1,6.765,106,8.659,.843,'763b2f',11)
box(0,-8.184,7.319,106,.618,.742,'884431',11)
box(0,-8.46,7.79,106,.216,.189,'b9937f',12)
for i in range(-27,28):
 box(i*1.936,-7.11,7.63,.052,.05,.974,'9d8c78',12)
for z in [7.72,8.051]:conduit((-53,-7.117,z),(53,-7.117,z),.048,'b6a599')
for s in [-1,1]:
 for k in range(33):
  x=(53.167+k*.349)*s;z=7.16-k*.214
  box(x,-4.188,z-.133,.356,7.55,.258,'887771',12)
  box(x,-8.017,z+.036,.356,.563,1.441,'9b4836',11)
  for off in [-2.8,-6.18,-7.59]:
   if k%3==0:
    conduit((x,off,z),(x,off,z+1.),.036,'b6a59c')
    if off==-7.59:box(x,off,z+.46,.13,.081,.069,'fff6e1',15)
   conduit((x-.19*s,off,z+1.1),(x+.188*s,off,z+.894),.042,'b8a797')
 for j in range(13):box((48+j*.42)*s,-.909,4.176,.338,.158,.052,'ffe1ac',15)
 for j in range(12):
  x=4.62*j*s
  box(x,-7.334,3.2,.43,.478,6.354,'a44c34',11)
  box(x+2.127,-7.055,6.213,1.231,.376,.23,'fff2cd',15)
flat(0,-19,.01,180.,42.,'8a8285',16)
axis()
commit('Main Entrance')
