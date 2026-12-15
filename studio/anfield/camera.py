import numpy as np
from math import *
def norm(x):return np.array(x)/max(.0000001,np.linalg.norm(x))
def smooth(t):return t*t*(3-2*t)
def mix(a,b,t):return np.array(a)*(1-t)+np.array(b)*t
def view(p,target,roll=0):
 f=norm(np.array(target)-p)
 r=norm(np.cross(f,[0,0,1]))
 u=np.cross(r,f)
 r,u=cos(roll)*r+sin(roll)*u,cos(roll)*u-sin(roll)*r
 mat=np.eye(4);mat[:3,:3]=[r,u,-f];mat[:3,3]=-mat[:3,:3]@p
 return mat
def perspective(deg,aspect,z,far=1450):
 f=1/tan(radians(deg)/2)
 return np.array([[f/aspect,0,0,0],[0,f,0,0],[0,0,-(far+z)/(far-z),-2*z*far/(far-z)],[0,0,-1,0]])

# Beat grid 80 bpm, 20 bars, phrase boundaries measured from the piano pickup.
cuts=[0,4.5,9,13.5,18,21.75,25.5,30,33.75,37.5,40.5,44.25,48,52.5,55.5,60]
def section(t):
 idx=int(np.clip(np.searchsorted(cuts,t,side='right')-1,0,len(cuts)-2))
 u=(t-cuts[idx])/(cuts[idx+1]-cuts[idx]);v=.46*u+.54*smooth(u)
 return idx,v
def xyz(k,p):
 x,y,z=p
 if k==14:return np.array([87.-y,53.7+x,z])
 if k==13:return np.array([y-97.,-x,z])
 return np.array([y-101.1,-8.-x,z+7.5])
def camera(t):
 k,u=section(t)
 def lerp(a,b):return mix(a,b,u)
 ex=1.;r=0
 if k==0:
  i=13
  p=xyz(i,lerp([22.2,-37.5,6.69],[39.3,-23.2,10.2]))
  q=xyz(i,lerp([43.1,0,20.04],[49.45,0,18.832]))
  f=lerp(57,54)
 elif k==1:
  i=14
  p=xyz(i,lerp([-2.085,-9.89,1.64],[.208,-7.62,2.218]));q=xyz(i,lerp([-.016,0,3.382],[.123,0,3.688]));f=lerp(80,86)
 elif k==2:
  i=15
  p=xyz(i,lerp([1.66,-5.364,2.724],[-5.22,-5.02,3.37]));q=xyz(i,lerp([.032,0,3.676],[-4.249,0,3.748]));f=lerp(72,74)
 elif k==3:
  i=1;p=lerp([-.07,-1.26,2.85],[.837,-2.07,1.723]);q=lerp([.008,-.021,.005],[-.681,2.95,1.321]);f=lerp(96,86)
 elif k==4:
  i=2;track=.165*u+.835*smooth(np.clip((u-.294)/.412,0,1))
  p=mix([-.89,1.648,1.487],[.206,1.691,1.622],track);q=mix([-.506,3.126,1.527],[.522,3.13,1.565],track);f=lerp(69.5,68.5)
 elif k==5:
  i=3;p=lerp([-53.55,.354,1.44],[-51.07,.014,1.738]);q=lerp([-49.38,0,2.104],[-49.61,.0,2.324]);f=lerp(66,79)
 elif k==6:
  i=4
  p=lerp([-49.38,.045,1.379],[-35.41,-.027,1.616]);p[2]+=.017*sin(16.*u)
  q=lerp([-35.55,-.21,1.07],[23.48,2.,6.65]);f=lerp(81,66);ex=lerp(1.23,1.)
 elif k==7:
  i=5
  p=lerp([-11.17,12.49,4.676],[10.1,-12.03,8.386])
  q=lerp([48.,1.,11.384],[41.,3.,16.98]);f=lerp(75,68)
 elif k==8:
  i=6;p=lerp([32.01,-29.46,4.24],[20.68,-.781,13.83]);q=lerp([-57.9,1.72,15],[-50.,4.,17.93]);f=lerp(68,73)
 elif k==9:
  i=16;p=lerp([-39.261,3.845,1.131],[-39.586,5.178,1.208])
  q=lerp([-40.822,5.203,1.161],[-40.592,5.601,1.179]);f=lerp(58,65)
 elif k==10:
  i=7;p=lerp([-28.7,-9.,11.4],[-6.17,14.87,4.37]);q=lerp([3.3,66,11.7],[1,59,9.65]);f=lerp(63,78)
 elif k==11:
  i=8
  p=lerp([-34.57,-50.172,.258],[-34.314,-49.57,.401])
  q=lerp([-33.408,-49.914,.082],[-33.37,-49.955,.072]);f=lerp(47.5,52)
 elif k==12:
  i=9;p=lerp([-5.42,27.343,9.43],[1.43,6.43,3.69]);q=lerp([0,-68,10.38],[0,-67,9.94]);f=lerp(76,84)
 elif k==13:
  i=10;p=lerp([-4.67,-65.54,6.03],[3.74,-62.805,8.683]);q=lerp([1.08,-44.62,3.15],[.0,-32.,4.136]);f=lerp(72,76)
 else:
  i=11;a=lerp(.298,.024)
  d=lerp(44,31.33);p=[sin(a)*d,-cos(a)*d,lerp(110,196)]
  q=[0,0,6.85];f=lerp(76,77);r=lerp(-.098,0.)
 return i,np.array(p),np.array(q),float(f),r,float(ex)

