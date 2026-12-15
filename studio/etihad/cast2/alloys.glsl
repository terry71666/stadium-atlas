
// All metal is shaded in the coordinate system of the local plinth.
float noiseT(vec3 q){
 vec2 a=vec2(dot(vec3(.892,.31,.22),q),dot(vec3(-.424,.791,.493),q));
 vec2 b=vec2(dot(vec3(.12,.715,-.701),q),dot(vec3(-.905,.329,.341),q));
 return (tex(a)+tex(b+vec2(11.,63.))-1.)*1.39;
}
vec3 roughBump(vec3 q){
 return vec3(noiseT(q),noiseT(q+vec3(11.,19.5,1.)),noiseT(q+vec3(7.13,-8.,3.)));
}
float lobe(vec3 r,vec3 d,float a){
 return pow(sat(dot(r,normalize(d))),a);
}
float stripL(vec3 r,vec3 d,float d1,float d2){
 vec3 u=normalize(cross(d,vec3(0.,0.,1.))),v=normalize(cross(u,d));
 return exp(-sq(dot(u,r)*d1)-sq(dot(v,r)*d2))*smoothstep(.0,.54,dot(normalize(d),r));
}
vec3 polished(vec3 P,vec3 N,vec3 V,int id){
 float east=p.x>0.?1.:0.;
 vec3 ka=normalize(vec3(-1.015,-.737,1.11)),kb=normalize(vec3(1.14,.76,.843));
 float fog=.014;
 float b1=noiseT(P*3.66);
 float b2=noiseT(P*19.7);
 float b3=noiseT(P*66.66);
 float b4=noiseT(P*219.);
 float b5=noiseT(P*610.);
 float occ=clamp(shade,0.,1.);
 vec3 warm=vec3(1.,.855,.639);
 vec3 cool=vec3(.47,.717,1.);
 float k=sat(dot(N,ka)),r=sat(dot(N,kb));
 float top=pow(sat(.54+.46*N.z),2.);
 float day=1.-night;
 vec3 H=reflect(-V,N);
 if(id==34||id==36){
  // Stone is mottled at three real-world scales. Negative lettering follows the same light.
  float ink=0.,rim=0.;
  if(id==36){
   vec2 ss=max(vec2(.000093),fwidth(uv)*.77);
   float a=texture(atlas,uv).a;
   if(a<.011)discard;
   ink=a;
   rim=texture(atlas,uv+ss*vec2(.96,.88)).a-texture(atlas,uv-ss*vec2(.96,.88)).a;
  }
  float pores=.102*b1+.087*b2+.128*b3+.227*b4+.28*b5-.224*smoothstep(.365,.496,b4);
  float streaks=.044*noiseT(vec3(P.xy*27.,P.z*2.6));
  float castShade=.56+.42*smoothstep(-.026,.282,P.z);
  float fleck=max(.024,.8+pores+streaks);
  vec3 al=base*base*fleck*occ;
  if(id==36){al=mix(vec3(.424,.414,.396),vec3(.489,.469,.423),1.-east)*fleck;}
  vec3 lit=mix(vec3(.183,.262,.329),vec3(.046,.076,.152),night)+(.079+.668*day)*k*vec3(1.,.968,.87)+vec3(.22,.315,.419)*top;
  float side=.5+.35*east;
  vec3 light=vec3(0.);
  for(int si=-1;si<=1;si+=2){
   vec3 L=vec3(float(si)*(east>.5?1.068:1.895),east>.5?-1.577:-1.77,.06)-P;
   light+=vec3(.128,.29,.565)*sat(dot(N,normalize(L)))/(.99+dot(L,L)*1.76);
  }
  vec3 colour=al*(lit+.43*light)*castShade;
  if(id==36)colour=colour*(1.-.747*ink)+vec3(.79,.835,.914)*max(.0,-rim)*(.164-.092*night);
  return colour+vec3(.0034,.0042,.0077);
 }
 if(id==33||id==37){
  float burn=.095*b2+.08*b3+.052*b4+.184*b5;
  float brush=noiseT(vec3(P.x*21.,P.y*120.,P.z*621.));
  float value=.866+burn+.154*brush;
  vec3 chrome=vec3(.314,.414,.566)*(.16+.79*top+.52*k+.25*r);
  chrome+=vec3(1.,.908,.797)*stripL(H,vec3(-.637,-.944,.71),2.55,6.51);
  chrome+=vec3(.205,.536,1.)*.78*stripL(H,vec3(.71,.243,.117),7.561,1.712);
  chrome=mix(chrome,chrome*vec3(.44,.693,1.211),night);
  if(id==37){chrome*=vec3(.481,.306,.181);chrome+=vec3(.141,.079,.043)*max(0.,k);}
  return chrome*value*occ*(base*.87+.133);
 }
 if(id==16){
  // Lost-wax casting: recessed oxides, matte mould texture, burnished exposed creases.
  float worn=base.g;
  float scale=mix(1.,.704,base.b);
  N=normalize(N+scale*(.051*roughBump(P*41.)+.078*roughBump(P*119.)+.073*roughBump(P*381.)));
  H=reflect(-V,N);
  float fres=pow(1.-sat(dot(N,V)),3.36);
  float key=sat(dot(N,ka)),rim=sat(dot(N,kb));
  float skim=sat(dot(N,normalize(vec3(.684,-1.,-.389))));
  float grainMask=.38*b1+.54*b2+.522*b3+.498*b4+.438*b5;
  float polish=sat(.34+grainMask*.237+1.029*worn+.14*top-.344*(1.-occ));
  float rust=smoothstep(.39,.90,-.34*b1+b2+.644*b3+.56*b4+.32*(1.-occ));
  float br=clamp(.864+.079*b1+.128*b2+.135*b3+.172*b4+.156*b5,.36,1.42);
  vec3 al=mix(vec3(.029,.020,.016),vec3(.157,.103,.071),polish*.687);
  al=mix(al,vec3(.046,.075,.067),rust*.364);
  al*=br;
  vec3 diffuse=al*(vec3(.256,.324,.434)+vec3(.98,.867,.706)*1.188*uv.x*key+vec3(.404,.472,.627)*top+vec3(.82,.544,.383)*.347*skim);
  vec3 high=mix(vec3(.208,.148,.095),vec3(.991,.801,.542),polish);
  vec3 spec=high*uv.x*key*(.521*lobe(H,ka,12.)+.993*lobe(H,vec3(-.936,-.62,1.251),47.));
  spec+=high*vec3(.663,.853,1.169)*uv.y*rim*(.94*lobe(H,kb,15.)+.56*stripL(H,vec3(.96,.744,.435),2.73,5.4));
  spec+=high*(.095*lobe(H,vec3(.2,-1.,.53),13.)+.276*stripL(H,vec3(-.176,.25,1.),4.22,1.838))*top;
  spec+=high*.169*stripL(H,vec3(.734,-.612,.082),5.612,1.905);
  spec+=vec3(.397,.578,.73)*(.27+.47*top)*fres;
  float shadeConcavity=sat(.971+.44*worn);
  vec3 color=(diffuse*.895+spec*(.161+.487*polish))*pow(occ,1.23)*pow(max(.024,base.r),1.11)*shadeConcavity;
  return color*vec3(1.,1.,1.025)+vec3(.0013,.0017,.002);
 }
 float metal=id==32?1.:0.,detail=id==35?1.:0.;
 float finish=sat(.628+.55*(base.b-.5)+.09*b3+.18*b4+.143*b5);
 vec3 modN=normalize(N+(.026+.057*(1.-metal))*roughBump(P*221.)+.018*roughBump(P*54.));
 H=reflect(-V,modN);
 float fres=pow(1.-sat(dot(modN,V)),3.58);
 // The top of the sky, a horizon, parallel canopy beams and pools of uplight.
 float skyMix=smoothstep(-.125,.279,H.z);
 vec3 env=mix(vec3(.039,.055,.079),mix(vec3(.641,.767,.94),vec3(.211,.349,.58),smoothstep(.05,.908,H.z)),skyMix);
 env+=vec3(.152,.134,.1)*smoothstep(.433,1.,-H.z);
 float envk=.93+(.12*b2+.18*b3+.176*b4+.17*b5);
 env*=envk*mix(vec3(1.,1.,.968),vec3(.376,.578,.946),night);
 vec3 reflection=vec3(.0048,.0076,.01);
 reflection+=uv.x*vec3(1.,.951,.872)*(.43+.32*day)*(
   .78*lobe(H,ka,5.)+3.223*stripL(H,ka,4.409,2.27)+.8*lobe(H,ka,63.));
 reflection+=uv.y*vec3(.683,.852,1.)*(1.27+.52*night)*(.694*lobe(H,kb,6.)+1.411*stripL(H,kb,5.32,2.55));
 reflection+=vec3(.394,.672,1.)*(.656+.756*night)*stripL(H,vec3(.83,-.661,.084),6.22,1.51);
 reflection+=vec3(.743,.84,.971)*(.593+.212*day)*stripL(H,vec3(-.42,.738,.79),2.273,10.71);
 float bounce=stripL(H,vec3(-.92,-.327,-.54),3.51,7.24)+.7*stripL(H,vec3(.32,.42,-.897),3.,6.46);
 reflection+=mix(vec3(.549,.643,.815),vec3(.145,.446,1.435),night)*bounce;
 float fill=.223+.71*top+.588*k*uv.x+.203*r*uv.y;
 vec3 paint=vec3(.191,.238,.286)*mix(vec3(.948,.984,1.022),vec3(.647,.81,1.324),night)*fill;
 vec3 outC=paint*.514+env*(.556+.174*metal)+reflection*(.283+.381*finish);
 outC+=vec3(.466,.634,.953)*fres*(.49+.54*night);
 float chroma=base.r*base.r;
 if(id==17)chroma=base.r*.522;
 if(id==35)chroma=base.r*.864;
 return outC*chroma*.948*pow(occ,1.337)*(.89+.215*base.b)+vec3(.0017,.003,.005);
}
vec3 monument(vec3 N,vec3 V){
 float theta=(p.x<0.?3.14159265:(p.y>24.?.17:p.y< -24.?-.17:0.));
 vec3 origin=p.x<0.?vec3(-132.,0.,5.628):p.y>24.?vec3(126.,49.,5.628):p.y< -24.?vec3(126.,-49.,5.628):vec3(135.,0.,5.628);
 mat3 W=mat3(-sin(theta),-cos(theta),0.,cos(theta),-sin(theta),0.,0.,0.,1.);
 return polished(W*(p-origin),W*N,W*V,m);
}



float settingShadow(vec3 p){
 if(abs(p.z-5.63)>.13||abs(p.x)<105.)return 1.;
 float theta=(p.x<0.?3.14159265:(p.y>24.?.17:p.y< -24.?-.17:0.));
 vec2 origin=p.x<0.?vec2(-132.,0.):p.y>24.?vec2(126.,49.):p.y< -24.?vec2(126.,-49.):vec2(135.,0.);
 vec2 size=p.x<0.?vec2(2.188,1.4785):p.y>24.?vec2(1.325,1.425):p.y< -24.?vec2(1.185,1.18):vec2(1.255,1.34);
 mat2 W=mat2(-sin(theta),-cos(theta),cos(theta),-sin(theta));
 vec2 loc=W*(p.xy-origin);
 vec2 q=max(abs(loc)-size+vec2(.037),vec2(0.));
 float gap=length(q);
 return .191+.386*smoothstep(.0,.21,gap)+.261*smoothstep(.0,.84,gap)+.162*smoothstep(.0,2.36,gap);
}
