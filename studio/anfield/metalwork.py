# 3D relief lettering and cast metal details
import mapbox_earcut as cut
from PIL import ImageOps
def sculpt(im,x,y,z,w,h,c='efdfb8',depth=.018,style=12,reverse=False,esp=1.12):
 # Image is a 1-channel stencil authored here or an official brand mark.
 a=im.getchannel('A') if im.mode=='RGBA' else im.convert('L')
 a=a.crop(a.getbbox())
 if w==None:w=a.width*h/a.height
 if h==None:h=a.height*w/a.width
 mask=np.asarray(a).copy()
 ctr,rel=cv2.findContours((mask>=122).astype('uint8'),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_SIMPLE)
 if not ctr:return
 for j,rr in enumerate(rel[0]):
  if rr[3]!=-1:continue
  ends=[];pts=[];idx=j
  while idx!=-1:
   xy=cv2.approxPolyDP(ctr[idx],esp,True).reshape(-1,2)
   if len(xy)>2:
    p=[(x+(u/a.width-.5)*w,z+(.5-v/a.height)*h) for u,v in xy.tolist()]
    for m,b in enumerate(p):
     aa=p[m-1]
     face((aa[0],y,aa[1]),(b[0],y,b[1]),(b[0],y+depth,b[1]),(aa[0],y+depth,aa[1]),dim(c,.54),style)
    pts+=p;ends.append(len(pts))
   idx=rr[2] if idx==j else rel[0][idx][0]
  if not ends:continue
  tri=cut.triangulate_float64(np.asarray(pts,'float64'),np.asarray(ends,'uint32')).reshape(-1,3)
  co=[(px,y,pz) for px,pz in pts]
  for a0,b0,c0 in tri:
   face(co[a0],co[b0],co[c0],None,c,style)
   if reverse:face(plus(co[c0],(0,depth,0)),plus(co[b0],(0,depth,0)),plus(co[a0],(0,depth,0)),None,c,style)
def letters(s,x,y,z,height,w=None,c='eeeeea',facefont='arialbd',depth=.016,style=12,spacing=0,reverse=False):
 ft=font(184,facefont)
 im=Image.new('L',(round(ft.getlength(s))+90+len(s)*spacing,360))
 brush=ImageDraw.Draw(im)
 if spacing:
  m=27
  for ch in s:
   brush.text((round(m),23),ch,fill=255,font=ft);m+=ft.getlength(ch)+spacing
 else:brush.text((25,23),s,255,ft)
 sculpt(im,x,y,z,w,height,c,depth,style,reverse,esp=.94)
def profile(x,y,z,coords,colour='f6efe0',depth=.056,style=12):
 a=np.array(coords,'float64')
 tri=cut.triangulate_float64(a,np.array([len(a)],'uint32')).reshape(-1,3)
 pts=[(x+u,y,z+v) for u,v in a.tolist()]
 for m,q in enumerate(pts):
  a=pts[m-1];face(a,q,plus(q,(0,depth,0)),plus(a,(0,depth,0)),dim(colour,.59),style)
 for a,b,c in tri:face(pts[a],pts[b],pts[c],None,colour,style)
def sweep(points,r,c,shape=6,style=12):
 # Continuous round tube in a vertical plane.
 for j,p in enumerate(points):
  a=points[max(j-1,0)];b=points[min(j+1,len(points)-1)]
  vec=unit(sub(b,a));v=unit(cross(vec,(0,1,0)));w=unit(cross(vec,v))
  rr=r(j/(len(points)-1)) if callable(r) else r
  section=[plus(plus(p,v,rr*cos(tau*h/shape)),w,rr*sin(tau*h/shape)) for h in range(shape)]
  if j:
   for i in range(shape):face(prev[i-1],prev[i],section[i],section[i-1],c,style)
  prev=section
def bend(ctrl,n=20):
 return [tuple(sum(comb(len(ctrl)-1,k)*t**k*(1-t)**(len(ctrl)-1-k)*ctrl[k][i] for k in range(len(ctrl))) for i in range(len(ctrl[0]))) for t in (j/n for j in range(n+1))]
def curl(x,y,z,rad,rot,side=1,turn=1.12,r=.017,c='191718'):
 points=[]
 for j in range(28):
  t=j/27.;a=rot+side*t*tau*turn
  rr=rad*(1-.916*t)
  points.append((x+cos(a)*rr,y,z+sin(a)*rr))
 sweep(points,lambda t:r*(1-.34*t),c,6)
 ball(*points[-1],r*1.32,r*1.32,r*1.32,c,6,12)
def quatrefoil(x,y,z,size,c):
 for i in range(4):
  a=i*pi/2
  sweep([(x+size*(cos(a)*sin(t)*.25+sin(a)*(.46+.51*cos(t))),y,z+size*(-sin(a)*sin(t)*.25+cos(a)*(.46+.51*cos(t)))) for t in np.linspace(-pi,pi,20)],.008,c,4)
def hexbolt(x,y,z,r=.013,col='cbab60'):
 pipe((x,y,z),(x,y-.012,z),r,col,6,12,True)

