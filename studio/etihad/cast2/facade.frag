#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D atlas,grain;
uniform vec3 eye;
uniform float ex,night;
flat in int m;
in vec3 p,n,base;
in vec2 uv;
in float shade;
out vec4 frag;
float sat(float v){return clamp(v,0.,1.);}
float sq(float v){return v*v;}
float spec(vec3 H,vec3 L,float power){return pow(sat(dot(H,normalize(L))),power);}
float ribbon(vec3 R,vec3 K,vec2 size){
 vec3 a=normalize(cross(K,vec3(0.,0.,1.)));
 vec3 b=normalize(cross(a,K));
 vec2 u=size*vec2(dot(R,a),dot(R,b));
 return exp(-dot(u,u))*smoothstep(0.,.52,dot(normalize(K),R));
}
vec3 tone(vec3 x){
 x=max(x,vec3(0.));
 vec3 c=(x*(1.76*x+.32))/(x*(1.62*x+.87)+.266);
 c=pow(clamp(c,0.,1.),vec3(.485));
 float y=dot(c,vec3(.21,.71,.08));
 return (mix(vec3(y),c,.962)-.45)*1.101+.45+mix(vec3(.004,.017,.037),vec3(.023,.003,-.013),y);
}
void main(){
 float a=(p.x<0.?3.14159265:(p.y>24.?.17:p.y< -24.?-.17:0.));
 mat3 W=mat3(-sin(a),-cos(a),0.,cos(a),-sin(a),0.,0.,0.,1.);
 vec3 N=normalize(W*n+vec3(.00000008)),V=normalize(W*(eye-p));
 if(dot(N,V)<0.)N=-N;
 vec3 key=normalize(vec3(-1.015,-.737,1.11)),edge=normalize(vec3(1.14,.76,.843));
 vec2 u=vec2(dot(vec3(.924,.444,.232),p),dot(vec3(-.352,.614,.895),p));
 float d=texture(grain,u*.0129).r-.5;
 float e=texture(grain,u*.0893).r-.5;
 float f=texture(grain,u*.2772).r-.5;
 float g=texture(grain,u*.5561).r-.5;
 float mark=texture(atlas,uv).a;
 float grainMix=.104*d+.132*e+.282*f+.312*g;
 float wet=m==16?.085:.031;
 vec3 h=normalize(N+wet*vec3(e,f,g)),H=reflect(-V,h);
 float fres=pow(1.-sat(dot(h,V)),3.6);
 float hemi=sq(.54+.46*h.z),keyL=sat(dot(key,h)),rim=sat(dot(edge,h)),occ=sat(shade);
 vec3 color=vec3(0.);
 if(m==16){
  float shine=sat(.346+.24*e+.125*d+1.027*base.g+.117*hemi-.32*(1.-occ));
  vec3 metal=mix(vec3(.028,.020,.014),vec3(.163,.111,.073),shine*.73);
  float tarnish=smoothstep(.32,.724,.91*e+.6*f+.38*d);
  metal=mix(metal,vec3(.045,.073,.066),.314*tarnish);
  metal*=max(.3,.889+grainMix);
  vec3 diff=metal*(vec3(.278,.345,.454)+vec3(1.12,.991,.816)*keyL*uv.x+vec3(.421,.493,.643)*hemi+vec3(.134,.084,.053)*sat(dot(h,vec3(.4,-.7,-.54))));
  vec3 lith=mix(vec3(.213,.164,.132),vec3(.979,.811,.589),shine);
  vec3 gloss=lith*uv.x*keyL*(.55*spec(H,key,12.)+1.03*spec(H,key,46.));
  gloss+=lith*vec3(.68,.86,1.176)*uv.y*rim*(.83*spec(H,edge,14.)+.476*ribbon(H,edge,vec2(2.82,5.42)));
  gloss+=.17*lith*ribbon(H,vec3(.782,-.59,.07),vec2(4.25,1.74));
  gloss+=vec3(.36,.512,.77)*(.341+.546*hemi)*fres;
  color=(diff+gloss*(.167+.47*shine))*pow(occ,1.25)*base.r*sat(.96+.47*base.g)+vec3(.0012,.0015,.002);
 }else if(m==32||m==35||m==17){
  vec3 env=mix(vec3(.043,.058,.081),mix(vec3(.682,.793,.948),vec3(.218,.367,.595),smoothstep(.06,.89,H.z)),smoothstep(-.116,.283,H.z));
  env+=vec3(.166,.133,.103)*smoothstep(.411,1.,-H.z);
  env*=mix(vec3(1.,1.,.96),vec3(.362,.562,.935),night)*(.927+grainMix*.645);
  vec3 shine=uv.x*vec3(1.,.951,.878)*(.747-.304*night)*(.817*spec(H,key,5.)+3.15*ribbon(H,key,vec2(4.37,2.31))+.7*spec(H,key,61.));
  shine+=uv.y*vec3(.673,.821,1.)*(1.17+.51*night)*(.672*spec(H,edge,5.)+1.15*ribbon(H,edge,vec2(5.1,2.48)));
  shine+=vec3(.407,.683,1.)*(.65+.77*night)*ribbon(H,vec3(.83,-.65,.09),vec2(6.21,1.51));
  shine+=mix(vec3(.566,.683,.819),vec3(.187,.427,1.38),night)*ribbon(H,vec3(-.92,-.321,-.54),vec2(3.58,7.23));
  float fill=.23+.717*hemi+.595*keyL*uv.x+.211*rim*uv.y;
  color=vec3(.098,.121,.151)*fill+env*(m==32?.713:.56)+shine*(.407+.19*base.b)+vec3(.446,.619,.93)*fres*(.487+.52*night);
  float factor=m==17?base.r*.531:(m==35?base.r*.885:base.r*base.r);
  color=color*factor*pow(occ,1.29)*.937+vec3(.0016,.003,.005);
 }else if(m==33||m==37||m==1){
  vec3 v=vec3(.313,.426,.574)*(.175+.773*hemi+.539*keyL+.231*rim);
  v+=vec3(1.,.922,.825)*ribbon(H,vec3(-.63,-.946,.72),vec2(2.5,6.58));
  v+=vec3(.181,.394,.754)*ribbon(H,vec3(.74,.253,.112),vec2(7.1,1.77));
  v*=mix(vec3(1.),vec3(.46,.69,1.18),night);
  if(m==37)v=v*vec3(.481,.306,.181)+vec3(.148,.08,.047)*keyL;
  color=v*(.894+grainMix)*occ*(base*.88+.121);
 }else if(m==2){
  color=base*base*(1.24+night*3.);
 }else{
  if(m==36&&mark<.08)discard;
  vec3 al=base*base*occ*max(.141,.825+grainMix);
  if(m==36)al=mix(vec3(.413,.403,.389),vec3(.485,.462,.421),float(p.x<0.))*max(.161,.825+grainMix)*(1.-.774*mark);
  color=al*(mix(vec3(.182,.253,.32),vec3(.043,.08,.19),night)+vec3(1.,.961,.884)*(.75-.665*night)*keyL+vec3(.22,.325,.41)*hemi);
  color*=.564+.436*smoothstep(5.61,5.91,p.z);
 }
 frag=vec4(tone(color*ex),1.);
}
