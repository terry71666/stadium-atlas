# Upholstered bucket seats along the Main Stand touchline.
axis(0,1)
crimson='bd0e27';plum='921123';ebony='1b1c24';ivory='e7e8e5'
def shaped(val,pow0=.56):
 return copysign(abs(val)**pow0,val)
exec(open('padding.py',encoding='utf-8-sig').read())
softness=1
def pad(cx,cy,cz,rx,ry,rz,co,n=14):
 rows=[]
 for elev in (-1.566,-1.23,-.737,0,.737,1.23,1.566):
  row=[]
  for j in range(n):
   ang=j*tau/n
   row.append((cx+rx*shaped(cos(ang))*shaped(cos(elev)),cy+ry*shaped(sin(ang))*shaped(cos(elev)),cz+rz*shaped(sin(elev))))
  rows.append(row)
 pillow(rows,co)
def chair(x,y,z):
 # Steel pedestal and track
 box(x,y,z+.041,.46,.52,.08,ebony,18)
 box(x,y,z+.256,.159,.189,.413,ebony,18)
 box(x,y,z+.369,.492,.46,.072,'22212a',18)
 pad(x,y-.037,z+.471,.314,.328,.1,'b30620',20)
 pad(x,y-.052,z+.521,.233,.302,.078,'ce1129',20)
 for s in [-1,1]:
  # lateral wing and shaped bolsters
  rows=[]
  for h,dx,dy,w,d in [(.403,.26,-.132,.003,.019),(.447,.278,-.098,.041,.148),(.517,.277,-.064,.075,.305),(.579,.266,-.048,.084,.288),(.627,.255,.035,.071,.194),(.646,.253,.074,.039,.123),(.654,.253,.080,.001,.005)]:
   ring=[(x+s*(dx+w*shaped(cos(tau*j/12))),y+dy+d*shaped(sin(tau*j/12)),z+h) for j in range(12)]
   rows.append(ring)
  pillow(rows,'be1128')
  rows=[]
  for h,dx,dy,w,d in [(.462,.234,.131,.001,.005),(.511,.239,.121,.059,.098),(.65,.243,.114,.073,.132),(.728,.234,.149,.065,.13),(.831,.231,.19,.056,.098),(.97,.265,.158,.068,.15),(1.083,.277,.143,.073,.159),(1.163,.24,.164,.057,.12),(1.216,.197,.204,.031,.076),(1.235,.193,.214,.001,.006)]:
   ring=[(x+s*(dx+w*cos(tau*j/12)),y+dy+d*sin(tau*j/12),z+h) for j in range(12)]
   rows.append(ring)
  pillow(rows,'b70921')
  for dz in [.0,.008]:
   pipe((x+.174*s,y-.332,z+.501+dz),(x+.204*s,y+.089,z+.561+dz),.0027,'8f0f1d',4,18)
  pipe((x+.294*s,y+.138,z+.525),(x+.294*s,y+.18,z+.715),.032,'2b2428',8,18)
 # padded high back, continuous curved outer shell
 rows=[]
 for h,w,d,dy in [(.481,.202,.036,.125),(.527,.241,.061,.132),(.614,.24,.078,.172),(.673,.238,.074,.183),(.75,.231,.069,.208),(.826,.22,.070,.207),(.933,.225,.068,.224),(1.03,.244,.072,.236),(1.095,.256,.073,.239),(1.129,.253,.069,.241),(1.189,.214,.091,.229),(1.371,.164,.083,.222),(1.408,.14,.074,.217),(1.421,.116,.059,.217),(1.425,.11,.001,.217)]:
  row=[]
  for j in range(24):
   a=tau*j/24;tx=shaped(cos(a),.488)
   row.append((x+w*tx,y+dy+d*shaped(sin(a),.443)-.018*abs(tx)**3,z+h))
  rows.append(row)
 pillow(rows,'bd0d24')
 for h0,h1,u in [(.526,.79,.195),(.808,1.084,.219),(1.112,1.317,.178)]:
  for m in (-1,1):
   a=(x+m*(u-.019),y+.120+.049*(h0-.86),z+h0)
   b=(x+m*u,y+.129+.024*(h1-.86),z+h1)
   pipe(a,b,.0036,'930a20',6,18)
   if softness==2:tuft(a,b,m,1)
 for h,w,dy in [(.807,.201,.134),(1.103,.232,.154)]:
  for i in range(12):
   k=i/6.-1;v=(i+1)/6.-1
   pipe((x+w*k,y+dy-.022*k*k,z+h),(x+w*v,y+dy-.022*v*v,z+h),.004,'89081c',4,18)
 panel(x,y+.131,z+.979,.103,.185,'bird')
 if softness==2:
  for h,w,dy in [(.807,.201,.134),(1.103,.232,.154)]:
   for j in range(54):
    def pt(t):return (x+w*t,y+dy-.022*t*t-.006,z+h+.006)
    pipe(pt(j/27-1),pt((j+.673)/27-1),.00098,'ec4a55',4,18)
closechairs=[];farchairs=[]
for s in [-1,1]:
 for j in range(2):
  y=40.467+j*1.2;z=.165+j*.487
  box(s*9.1,y,z-.39,12.94,1.203,.79,'6b3435',8)
  box(s*9.1,y-.528,z+.024,12.94,.084,.028,'e9cb6e',18)
  for i in range(15):
   x=s*(3.072+i*.844);(closechairs if i<5 and s>0 and j==0 else farchairs).append(P(x,y,z+.024))
  for x in [2.48,15.77]:
   box(x*s,y,z+.448,.079,1.24,.889,ivory,18)
   pipe((x*s,y-.608,z+.926),(x*s,y+.613,z+.926),.028,'aaadb5',9,18)
 box(9.1*s,42.392,1.284,13.32,.17,2.682,ivory,18)
 box(9.1*s,42.289,2.688,13.31,.129,.179,'ece9df',18)
 for j in range(8):
  x=s*(3.171+j*1.648)
  box(x,42.612,2.95,.069,.124,.61,'999999',18)
 pipe((s*2.47,42.39,3.22),(s*15.76,42.39,3.22),.036,'e1e1e0',8,18)
 box(s*9.102,39.493,.049,13.399,.627,.11,'823e3b',8)
 for k in range(2):box(s*9.102,39.306+k*.447,.112,13.39,.052,.018,'e0aa39',18)
 for y0 in [38.56,39.1]:box(9.102*s,y0,.044,13.43,.418,.069,'aa3c39',8)
 for k in range(165):box(s*(2.437+.081*k),38.82,.052,.035,.187,.07,'45454d',18)
commit('Dugouts')
for softness,locations,name in [(1,farchairs,'Technical area seats'),(2,closechairs,'Home dugout upholstery')]:
 chair(0,0,0)
 instances(name,locations)
axis()

