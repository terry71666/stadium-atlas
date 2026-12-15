// Evening lighting for the new exterior work.
float rnd2(vec2 x){return fract(52.982*fract(dot(x,vec2(.06711056,.00583715))));}
vec3 masonry(vec2 uv,vec3 color, float scale) {
 vec2 f=uv*vec2(4.43,13.1)*scale;
 f.x+=.5*mod(floor(f.y),2.);
 vec2 b=floor(f);vec2 u=fract(f);
 float rr=noise(b+.5);
 float wear=noise(uv*87.)*.068+noise(uv*24.)*.068;
 float edge=max(abs(u.x-.5)*1.953,abs(u.y-.5)*2.11);
 float soft=min(.31,length(fwidth(f))*.127);
 float mortar=smoothstep(.907-soft,.968+soft,edge+.036*wear);
 float mask=1.-smoothstep(.82,1.8,length(fwidth(f)));
 float lip=smoothstep(.22,.06,u.y)*.23-smoothstep(.76,.95,u.y)*.31;
 vec3 c=color*(.718+rr*.443+wear+mask*lip)+vec3(.069,.07,.055)*(rnd2(b)-.5);
 return mix(c,vec3(.633,.502,.416)*(.8+rr*.29),mix(.127,mortar,mask)*.67);
}
float spotlight(vec2 p,vec2 centre,vec2 spread){vec2 d=(p-centre)/spread;return exp(-dot(d,d));}
vec3 deck(vec2 u,vec3 b) {
 vec2 v=u*vec2(1.25,2.5);
 v.x+=floor(v.y)*.5;
 float seam=smoothstep(.476,.505,max(abs(fract(v.x)-.5),abs(fract(v.y)-.5)));
 float grain=.092*noise(u*16.)+.26*noise(u*160.);
 return b*(.73+.18*noise(floor(v))+grain-.23*seam);
}
vec3 brushed(vec3 b,vec3 N,vec3 v,vec2 st,vec3 L,float lit){
 vec3 r=reflect(-v,N);
 float gloss=pow(abs(dot(N,normalize(v+L))),26.);
 float g=pow(.5+.5*cos(7.*r.z+1.5*r.y-.2),4.);
 float shine=.73+.22*r.z+.097*sin(st.y*5.+r.z*2.)+.1*g;
 vec3 c=b*(lit+shine*.53);
 c*=.967+.066*noise(vec2(2.,65.)*st);
 c+=vec3(.27,.18,.086)*gloss+vec3(.079,.112,.179)*(.34+.66*g)*(.68+.32*r.z);
 return c;
}
vec3 extlight(vec3 b,vec3 N,vec3 v,vec3 p,int k){
 bool gate=p.x>74.;
 bool wall=p.x< -98.2 && abs(p.y+8.)<12.5 && p.z>6.34 && p.z<17.35;
 vec3 local=gate?vec3(p.y-53.7,87.-p.x,p.z):vec3(-p.y,p.x+97.,p.z);
 if(wall)local-=vec3(8.,-4.1,7.5);
 float x=local.x,z=local.z,y=local.y;
 vec2 st=local.xz;
 vec3 l=normalize((gate?vec3(1.,-3.6,7.1):wall?vec3(-1.,-2.4,7.1):vec3(42.,-11.,1.8))-local);
 float ndl=max(.0,dot(l,N));
 float rim=pow(clamp(1.-dot(N,v),0.,1.),3.5);
 vec3 c=vec3(0.);
 if(k==11)b=masonry(st,b,1.);
 if(k==16)b=deck(local.xy,b);
 if(gate){
  float lamp=spotlight(vec2(abs(x),z),vec2(4.32,3.36),vec2(.886,1.71));
  float shaft=.44+.126*N.z+.27*ndl+.47*lamp;
  if(k==11) c=b*vec3(1.21,.964,.794)*shaft;
  if(k==12){
   bool brightMetal=b.r>.61 && b.g>.425;
   float edgeLit=.34+.29*ndl+.077*N.z+.26*abs(sin(x*2.+.8*z));
   if(brightMetal)c=brushed(b,N,v,st,l,edgeLit)*vec3(1.24,1.05,.858);
   else {
    c=b*(.433+.318*ndl+lamp)+.02;
    c+=vec3(.223,.226,.232)*pow(max(dot(normalize(v+l),N),0.),19.)*.78+vec3(.232,.21,.146)*rim;
    if(b.r>b.g*1.8)c=b*(.95+ndl*.35);
   }
  }
  if(k==13)c=mix(vec3(.98,.63,.36)*(.65+.51*noise(floor(st*vec2(1.,.676)))),vec3(.224,.26,.34),.18+rim*.32);
  if(k==14){
   float q=.36+.12*cos(1.6*x-.28)+.08*sin(.71*z);
   c=b*mix(vec3(.292,.367,.49),vec3(.917,1.112,1.32),smoothstep(3.38,10.,z))*(.67+.45*q);
   c+=vec3(.05,.044,.046)*(N.z+.9);
   c*=.55;
   c+=vec3(.067,.07,.079)*spotlight(st,vec2(1.,6.5),vec2(5.1,2.9));
  }
  if(k==16)c=b*vec3(.59,.565,.666)*(.524+.636*lamp+.079*cos(11.*x))+.028;
 }else if(wall){
  float pool=.68+.23*spotlight(st,vec2(-3.7,4.7),vec2(1.78,3.0))+.113*cos(x*1.42);
  float key=.5+.36*ndl+.14*N.z;
  if(k==11){
   c=b*key*vec3(1.21,1.108,1.0)*pool;
   c+=vec3(.219,.006,.0)*exp(-sq((z-6.46)*2.51));
   c*=1.-.44*smoothstep(5.97,6.637,z);
  }else if(k==12 || k==17){
   c=brushed(b,N,v,st,l,.357+.2*ndl+.08*cos(z*2.3+x*.3))*vec3(1.,1.016,1.052);
   if(k==17)c+=vec3(.066);
  }else if(k==14 && y<-.121 && z<2.41){
    vec2 h=floor(st*vec2(32.,29.));
    vec2 cloth=vec2(h.x,h.y-3.8*sin(h.x*.052)-1.56*cos(h.x*.147));
    float tier=floor(cloth.y/13.);
    float f=mod(cloth.y,13.);
    float t=mod(cloth.x+27.*tier,63.);
    float gr=noise(h*.599+.5);
    float fold=.747+.253*cos(.24*h.x+.12*h.y)+.13*sin(.48*h.x);
    c=mix(vec3(.296,.027,.044),vec3(.76,.06,.099),noise(vec2(tier,floor((cloth.x+27.*tier)/63.))));
    float whiteBand=smoothstep(1.,.3,abs(f-4.))+.81*smoothstep(1.,.2,abs(f-10.))+.63*step(58.,t)+.76*step(t,.93);
    if(f<2.5)c*=.46;
    c=mix(c,vec3(.792,.688,.582),clamp(whiteBand,0.,1.));
    c*=fold*(.61+.41*gr);
  }else if(k==16)c=b*.57;
  else c=b*(.36+.3*ndl+.12*N.z);
 }else{
  float pool=spotlight(vec2(abs(x),z),vec2(49.5,11.),vec2(8.,26.));
  float light=mix(.185,.779,pool)+.133*max(0.,N.z)+.09*ndl;
  if(k==11) {
   c=b*vec3(1.356,.947,.818)*light;
   c+=vec3(.209,.045,.009)*spotlight(vec2(abs(x),z),vec2(49.9,10.57),vec2(4.7,10.));
   c*=.65+.35*smoothstep(.15,.75,abs(abs(x)-41.1));
   c*=1.-.53*smoothstep(25.,32.5,z);
   c*=.88+.11*cos(4.4+sin(x*.8)+sin(z*.367));
  }
  if(k==12) {
   c=b*(.255+.314*N.z+.202*ndl);
   c+=vec3(.11,.086,.069)*rim;
   if(z>31.&&N.z<-.6)c+=vec3(.181,.184,.18)*(.51+.33*cos(x*.792));
  }
  if(k==13){
   float bay=floor((abs(x)-1.)*.63);
   float floor0=floor((z-.2)/4.72);
   vec2 pane=vec2(bay,floor0);
   float f=noise(pane+.5);float fine=noise(local.xz*17.);
   float a=fract((z-.2)/4.72);
   c=b*(.732+.37*f);
   c*=.68+.23*pow(a,2.)+.15*noise(floor(vec2(x*4.,z*1.75)));
   c+=vec3(1.,.647,.233)*pow(max(.0,.5+.5*sin(x*17.+f*6.+cos(25.*z))),8.)*pow(.5+.5*cos(z*8.),4.)*(.06+.64*f);
   c+=vec3(.133,.198,.287)*(.22+.75*rim+fine*.104);
   if(abs(x)<41. && z>9.1 && z<26.11)c+=vec3(.47,.01,.024)*(.46+pow(.5+.5*cos(z*1.33),3.2))*(.69+.3*f);
  }
  if(k==14)c=b*vec3(.55,.536,.52)*(.97+.095*cos(x*8.));
  if(k==16)c=b*.58+vec3(.095,.068,.052)*rim;
  if(k==17)c=brushed(b,N,v,st,l,.51+.21*ndl)*vec3(.962,1.012,1.044);
 }
 if(k==15)c=b*2.38;
 return c;
}
