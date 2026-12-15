# Roofline and light pools for the closing overhead shot. Stadium surroundings are schematic.
axis()
def blockrow(x,y,n,rot):
 axis(cos(rot),sin(rot),(x,y,0))
 h=5.3+random.random()
 for j in range(n):
  if j%10==9:continue
  ww=5.112;a=j*ww
  shade=dim(random.choice(['353944','5b5657','4e5661','282d39']),.8+.4*random.random())
  brick=random.choice(['63392a','7f4230','663827','85523d'])
  box(a,0,h*.5-1.,ww-.014,8.101,h+1.,brick,22)
  for s in [-1,1]:
   face((a-ww/2,s*4.34,h-.69),(a+ww/2,s*4.34,h-.69),(a+ww/2,0,h+1.3),(a-ww/2,0,h+1.3),shade,22)
   face((a+s*ww/2,-4.1,h-.634),(a+s*ww/2,4.1,h-.634),(a+s*ww/2,0,h+1.258),None,brick,22)
  if j%2:
   box(a+2.52,.331,h+1.162,.704,1.479,2.188,brick,22)
   for dz in [-.14,.24,.56]:box(a+2.52,dz,h+2.46,.245,.217,.608,'8c5140',22)
  box(a,-3.58,h-.146,ww,.244,.097,'242633',22)
  for dx in [-1.114,1.176]:
   for z in [1.22,3.528]:
    bright=random.uniform(0,1)<.49
    box(a+dx,-4.068,z,1.176,.036,1.25,'e39f56' if bright else '363749',23 if bright else 22)
    box(a+dx,-4.096,z,.054,.076,1.267,'131823',22)
  if j%4==1:
   box(a,-7.522,1.63,.095,.094,6.141,'35333a',22)
   box(a,-7.943,4.764,.15,.903,.146,'573e35',22)
   box(a,-8.477,4.696,.348,.618,.122,'ffb56a',23)
  if j%3:box(a,-6.127,-.476,3.76,1.682,1.381,random.choice(['30323a','30303b','5f5658','736d69']),22)
for k in range(4):
 blockrow(125,-136.-k*18.6,48,pi)
for s in [-1,1]:
 for k in range(3):
  blockrow(s*(126.+k*19.6),-119*s,43,pi*.5*s)
axis()
commit('Terraces')
# Tree groups around the park, north of the stadium
for j in range(176):
 x=random.uniform(-141,128)
 y=random.uniform(133,222)
 d=random.uniform(2.8,5.9)
 if abs(x-27-.26*(y-130))<6.6:continue
 pipe((x,y,-2),(x,y,d+.7),.197,'40372e',5,22)
 ball(x,y,d+1.,d*.92,d,d*.93,random.choice(['30453a','293938','26383a','3b493b']),7,22)
for j in range(8):
 x=32+j*3.5;y=127+j*12.68
 pipe((x,y,-1.73),(x,y,4.03),.067,'565562',5,22)
 box(x,y,4.15,.57,.37,.19,'ffb56c',23)
axis()
commit('Stanley Park')

