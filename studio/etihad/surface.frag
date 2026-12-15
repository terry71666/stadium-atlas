#version 330
in vec3 p,n,base;
in vec2 uv;
in float shade;
flat in int m;
out vec4 frag;
uniform sampler2D atlas,grain;
uniform sampler2DShadow sunDepth;
uniform vec3 eye,sun;
uniform mat4 lightVP;
uniform float night;
uniform int room;
uniform float time,mirrorPass;
uniform sampler2D refl1,refl2;
uniform vec2 dimensions;
uniform sampler3D visibility;
uniform vec3 vlo,vhi;
uniform float vox;
float probe(vec3 P,vec3 N){
 vec3 coords=clamp((P+N*vox*.83-vlo)/(vhi-vlo),.009,.991);
 coords.z*=.5;
 vec3 plus=texture(visibility,coords).rgb,minus=texture(visibility,coords+vec3(0.,0.,.5)).rgb;
 return dot(N*N,mix(minus,plus,step(vec3(0.),N)));
}
const vec3 sky=vec3(.56,.753,1.013);
const vec3 ice=vec3(.32,.64,1.0);
float sq(float x){return x*x;}
float sat(float v){return clamp(v,0.,1.);}
float tex(vec2 p){return texture(grain,p/512.).r;}
float lo(vec2 p){return textureLod(grain,p/512.,0.).r;}
float grid(vec2 g,float width){
 vec2 w=max(vec2(.0001),fwidth(g));
 vec2 s=(1.-smoothstep(vec2(width)-w,vec2(width)+w,abs(fract(g+.5)-.5)))*clamp(vec2(.65)-w,0.,.65)/.65;
 return max(s.x,s.y);
}
vec3 power(vec3 x,float y){return pow(max(vec3(0.),x),vec3(y));}
float shadow(vec3 N,float d){
 vec3 q=(lightVP*vec4(p+N*.05,1.)).xyz*.5+.5;
 if(any(greaterThan(abs(q.xy-.5),vec2(.496))))return 1.;
 q.z-=.000036;
 vec2 k=vec2(.71,1.4)/vec2(textureSize(sunDepth,0));
 return .2*(texture(sunDepth,q)+texture(sunDepth,q+vec3(k,0))+texture(sunDepth,q-vec3(k,0))+texture(sunDepth,q+vec3(k.y,-k.x,0))+texture(sunDepth,q+vec3(-k.y,k.x,0)));
}
vec3 interior(vec3 p,vec3 N,vec3 V,vec3 al,float spec,int id){
 vec3 pos=p;
 vec3 R=reflect(-V,N);
 vec3 outC=vec3(0.);
 float fres=pow(1.-sat(dot(N,V)),4.);
 vec3 glow=vec3(0.);
 if(id==1){
  float radius=length(pos.xy);
  vec2 q=normalize(pos.xy+vec2(.001));
  float rim=smoothstep(3.,4.8,radius);
  float v1=sat(dot(N,normalize(vec3(-q*.68,.99))));
  float v2=sat(dot(N,normalize(vec3(q*.43,1.))));
  float light=exp(-sq((radius-4.875)*1.67)-sq((p.z-2.94)*1.66));
  vec3 b=vec3(.31,.36,.44)+v1*vec3(.58,.589,.59)+vec3(.31,.28,.25)*v2+light*vec3(.62,.69,.76);
  b+=vec3(.21,.32,.41)*exp(-sq((radius-3.42)*2.)-sq((p.z-3.42)*3.));
  float falloff=.87+.13*smoothstep(.13,1.29,p.z);
  if(p.z<.57)falloff*=1.-.36*smoothstep(3.4,5.,radius);
  float refl=exp(-sq((length(pos.xy+R.xy*(3.4-pos.z)/max(.01,R.z))-3.24)*3.7));
  outC=b*al*falloff+vec3(.82,.9,1.)*spec*(refl*.55+v1*.24)*(.4+fres);
 }else{
  vec3 A=id==3 ? vec3(.205,.32,.478):vec3(.237,.346,.51);
  float hemi=.61+.39*N.z;
  outC=al*(A*hemi+vec3(.052,.066,.097));
  if(id==2){
   float stripe=exp(-sq((abs(p.x)-1.59)*2.1));
   vec3 L=normalize(vec3(-p.x*.38,2.25-p.y*.33,3.55-p.z));
   vec3 hit=p+R*max(0.,(3.24-p.z)/max(.005,R.z));
   float l=exp(-sq((abs(hit.x)-1.49)*3.2))*sat(R.z*7.);
   outC+=al*(vec3(.43,.57,.77)*(.26+.74*max(0.,dot(N,L)))+ice*stripe*.28);
   outC+=vec3(.63,.84,1.)*l*(spec+fres*.11);
   outC+=al*vec3(.45,.73,1.)*exp(-sq((p.y+9.)*.44));
   if(m==3)outC+=vec3(.41,.77,1.)*(.07+.65*l+.155*stripe+fres*.43);
  }else if(id==3){
   vec3 L=normalize(vec3(-p.x,1.5-p.y,4.71-p.z));
   float s=sat(dot(N,L));
   outC+=al*(.51+.39*s)*vec3(.91,.89,.87);
   outC+=vec3(.52,.8,1.)*spec*(.3+fres)*.77;
  }else if(id==4){
   float fall=.21+.27*smoothstep(-4.2,3.76,p.y);
   vec3 r=normalize(vec3(-p.x*.3,1.,4.65-p.z));
   outC+=al*fall*(.24+1.2*max(0.,dot(N,r)));
   outC+=ice*al*exp(-.28*abs(p.y-3.7))*.91;
   vec3 hit=p+R*max(0.,(4.48-p.z)/max(.001,R.z));
   float l=(exp(-sq((length(hit.xy-vec2(0.,.5))-2.8)*9.))+exp(-sq((length(hit.xy-vec2(0.,.5))-2.46)*9.)))*sat(R.z*9.);
   outC+=vec3(.5,.78,1.)*l*(spec+.18*fres);
  }else if(id==5){
   float w=exp(-sq((abs(p.x)-3.34)*2.));
   outC+=al*(vec3(.32,.249,.18)*(.39+.55*N.z)+vec3(.44,.29,.11)*w);
   outC+=vec3(.99,.81,.58)*(spec*.34+fres*.11)*w;
  }
 }
 if(m==25||m==26||m==16||m==1){
  float soft=pow(max(0.,R.z),8.);
  vec3 rc=mix(vec3(.12,.15,.23),vec3(.53,.71,.84),R.z*.5+.5);
  rc+=vec3(.62,.75,.96)*(.7+.6*sin((R.x+R.y)*22.))*smoothstep(.1,.89,R.z);
  rc+=vec3(1.08,.643,.291)*smoothstep(.919,.989,sin(atan(R.y,R.x)*9.+.63));
  rc+=vec3(1.46,2.16,2.34)*exp(-sq((R.z-.162)*44.));
  rc+=vec3(1.84,2.37,2.81)*exp(-sq((R.x+.45)*18.));
  rc*=.15+.8*smoothstep(-.82,.06,R.z)+fres*.64;
  rc+=.238*soft;rc+=.13*sat(dot(N,V));rc*=.53+.49*smoothstep(-.32,1.,sin(13.*R.y+R.x*5.+5.*R.z));
  if(m==25||m==26)outC=al*(.095+rc);
  else outC+=rc*al*.19;
 }
 return outC;
}
void main(){
 if(room==5 && m==3 && p.x<-48.991 && p.x>-58.659 && p.y>1.851 && p.y<1.951)discard;
 if(mirrorPass!=0.&&p.x< -48.92&&p.x> -58.85&&p.y*mirrorPass>1.794)discard;
 float d=distance(p,eye);
 vec3 V=(eye-p)/max(.001,d);
 vec3 N=normalize(n+vec3(.0000001));
 if(dot(N,V)<0.)N=-N;
 vec3 col=base;
 vec2 uv0=abs(N.z)>.59?p.xy:(abs(N.y)>.69?p.xz:p.yz);
 vec2 uv1=vec2(dot(p,vec3(.859,-.52,.173)),dot(p,vec3(.297,.653,.889)));
 float rough=.8,spec=.03;
 float grainy=tex(uv1*121.);
 vec3 glow=vec3(0.);
 vec4 logo=texture(atlas,uv);
 if(m==7||m==8||m==9||m==24){
  if(logo.a<.395)discard;
  col*=logo.rgb;
  if(m==9)glow=col*col*(room>0?.72:.24+.89*night);
  if(m==24)glow=col*col*1.34;
 }else if(m==2||m==29){
  glow=col*col*(m==29?vec3(3.4+10.6*night):vec3(1.8+3.4*night));
 }else if(m==10){
  float line=logo.a;
  vec2 g=p.xy;
  float stripe=cos(g.y*.597);
  float roll=.886+.149*smoothstep(-.1,.1,stripe)+.038*sin(g.x*.46+1.)+.018*cos(g.x*28.);
  float mottled=(tex(g*.65)-.49)*.076+(tex(g*5.)-.51)*.12+(tex(g*13.3)-.5)*.2+(tex(g*76.8)-.5)*.2+(tex(g*205.)-.5)*.32;
  float side=(.5+.5*sign(stripe)*V.y);
  vec3 s=mix(vec3(.128,.34,.131),vec3(.354,.61,.231),.5+.28*side+mottled);
  col=mix(s*(roll+mottled),vec3(.97,.988,.954),line);
  if(max((abs(g.x)-34.)/3.77,(abs(g.y)-52.5)/4.92)>1.)col=mix(col,vec3(.08,.30,.23),.74);
  N=normalize(N+vec3(tex(g*151.)-.5,tex(g*137.)-.5,0.)*.68);rough=.95;spec=.013;
 }else if(m==31){
  col*=.963;
  N=normalize(N*.25+vec3(0.,0.,.78));
  spec=.018;
 }else if(m==1||m==25||m==26){spec=m==1?.284:.9;rough=m==1?.28:.131;
 }else if(m==3){
  spec=.66;rough=.123;
  float grid1=grid(uv0*vec2(.522,.38),.013);
  col*=.84-grid1*.59;col+=.021*grainy;
  N=normalize(N+vec3(.031,-.012,.03)*(lo(floor(uv0*vec2(.522,.38)))-.5));
 }else if(m==4||m==6){
  float seams=grid(uv0*vec2(.697, .156),.016);
  float phase=(abs(N.z)>.65?uv0.y:uv0.x)*35.;
  float line=sin(phase)*sat(1.-fwidth(phase)*.25);
  col*=1.-.25*seams+.055*line;
  if(m==6)col*=.72+.19*sin(uv0.y*29.)*sat(1.-fwidth(uv0.y)*9.);
  else if(N.z<-.15)col*=.663;
  spec=.14;rough=.54;
 }else if(m==5||m==11||m==13||m==28){
  vec2 g=uv0*(m==11?vec2(1.48,2.67):(m==13?vec2(1.21):vec2(.715,.643)));
  if(m==11)g.x+=mod(floor(g.y),2.)*.5;
  float j=grid(g,.009);if(m==28)j=0.;
  col*=.907+lo(floor(g))*.111-j*.23+(.29*tex(uv0*90.)+.096*tex(uv0*.71)-.189);
  if(m==28)col*=.855+.23*tex(uv0/42.);
  spec=(m==11?.119:(m==13?.356:.04));rough=.47;
 }else if(m==12){
  vec2 g=uv0*vec2(.509,.292);float light=lo(floor(g));
  float panel=smoothstep(.27,.38,abs(fract(g.y)-.51));
  float window=1.-max(grid(g,.094),panel);
  if(abs(N.z)<.59){
   col*=1.-.63*window;
   glow+=vec3(1.,.62,.29)*window*smoothstep(.747,.77,light)*(.014+.93*night);
  }else col*=.623-.25*grid(g*.21,.024);
 }else if(m==14||m==19||m==30||m==27){
  col*=.901+.189*tex(uv0*481.);
  if(m==30)col*=.933+.163*tex(uv0*vec2(144.,2.41));
  rough=.46;spec=m==19?.132:.045;
 }else if(m==17||m==16){
  vec2 a=uv1*vec2(15.,25.);a.x+=floor(a.y)*.62;float pa=lo(floor(a));
  float crack=grid(a,.045);
  if(m==17){
   col*=.73+.34*pa-.53*crack;
   N=normalize(N+vec3(pa-.5,lo(floor(a)+21.)-.5,lo(floor(a)+63.)-.5)*.69);
  }else col*=.82+.21*tex(uv1*7.)+.13*grainy;
  spec=m==17?.32:.18;rough=.3;
 }else if(m==18){
  col*=.71+.3*tex(uv0*vec2(67.,2.))+.22*tex(uv0*vec2(231.,2.3));spec=.28;rough=.43;
 }else if(m==21){glow=col*col*1.1;}
 vec3 al=col*col;
 vec3 R=reflect(-V,N);
 float fres=pow(1.-sat(dot(N,V)),4.);
 vec3 c;
 if(((room==2&&abs(p.y)<2.66)||(room==5&&p.y<1.851&&p.y> -2.02))&&p.x< -42.35&&p.z<3.96)c=interior(vec3(p.y,-p.x-51.32,p.z),vec3(N.y,-N.x,N.z),vec3(V.y,-V.x,V.z),al,spec,room);
 else if(room==5)c=interior(vec3(p.x+53.7,abs(p.y)-6.36,p.z),N,V,al,spec,room);
 else if(room>0&&room!=2)c=interior(p,N,V,al,spec,room);
 else{
 float sunD=sat(dot(N,sun));
 float sunlight=shadow(N,d);
 float actual=mix(sunlight,0.,smoothstep(.25,1.,night));
 float hemi=N.z*.5+.5;
 float inside=(1.-smoothstep(57.,76.,max(abs(p.x)+15.,abs(p.y))))*(1.-smoothstep(26.,41.,p.z));
 float stand=smoothstep(1.,32.,p.z)*(1.-smoothstep(42.,60.,p.z))*step(.0,-dot(p.xy,N.xy));
 vec3 fill=mix(vec3(.129,.153,.158),vec3(.56,.699,.925),hemi);
 fill*=mix(.80,.386,stand);
 fill=mix(fill,vec3(.027,.049,.104)*(.55+.5*hemi),night);
 vec3 L=normalize(vec3(-p.xy*.61,38.-p.z));
 float stadiumLight=sat(.38+.9*dot(L,N));
 fill+=mix(.061,.782,night)*inside*stadiumLight*vec3(.97,1.,1.11);
 float edgeLight=(.04+.96*night);
 float pool=exp(-sq((p.z-18.)/15.))*smoothstep(73.,94.,length(p.xy));
 fill+=vec3(.057,.159,.458)*pool*edgeLight;
 if(m==19||m==22)fill+=vec3(.073,.111,.139)*(.82+night);
 if(m==10||m==31)fill+=vec3(.049,.068,.032);
 if(m==31){fill+=vec3(.123,.182,.085);sunlight=max(sunlight,.38);}
 if(m==4&&p.z>30.&&N.z>.47){
  vec2 g=p.xy;
  float sides=step(abs(g.x)+.1,abs(g.y)*.763);
  float ribs=mix(g.x,g.y,sides);
  float skyLights=mix(step(50.,abs(g.x))*step(abs(g.x),57.5),step(68.,abs(g.y))*step(abs(g.y),76.),sides);
  float k=grid(vec2(ribs*1.26,mix(g.y,g.x,sides)*.23),.041);
  al*=1.-k*.221-skyLights*.3;
  al*=.973+.05*tex(g/1.31);
 }
 if(m==10||m==31)al*=mix(.47,1.,smoothstep(.044,.162,length(p.xy)));
 vec3 sunColor=mix(vec3(1.36,1.146,.832),vec3(1.676,.732,.395),min(1.,night*2.));
 c=al*(fill+sunColor*sunD*actual);
 vec3 refl=mix(vec3(.09,.128,.152),vec3(.72,.86,1.07),smoothstep(-.28,.54,R.z))*mix(1.,.147,night);
 float specR=exp((sat(dot(sun,R))-1.)*(3./(rough*rough)));
 c+=sunColor*specR*mix(1.,3.5,spec)*spec*actual;
 if(m==11){
  float dist=length(p.xy);
  float pixel=tex(p.xy*.174);
  c*=.815+.265*pixel;
  c+=vec3(.06,.261,.668)*exp(-abs(dist-116.)*.124)*night;
  c*=1.-.28*exp(-abs(dist-106.)*.17);
 }
 if(m==3){
  vec2 g=uv0*vec2(.57,.223);
  float bars=grid(g,.017);float w=smoothstep(.73,.88,lo(floor(g)));
  c+=refl*(.48+.35*fres)*(1.-bars*.65);
  c+=vec3(.36,.7,1.)*(.096+.38*w)*(.24+.76*night);
  c+=vec3(.9,.62,.24)*night*step(.8,fract(uv0.y*.376))*.4;
 }else if(m==17||m==16){
  vec3 rc=mix(vec3(.033,.044,.066),vec3(.89,1.,1.19),smoothstep(-.21,.29,R.z))*(1.-night*.6);
  rc+=pow(sat(dot(R,normalize(vec3(.4,-.7,.37)))),54.)*vec3(2.26,1.94,1.63);
  rc+=vec3(.13,.39,1.6)*night*(1.+cos(R.x*13.))*(.42+.8*fres);
  rc+=vec3(.08,.29,.9)*night*max(0.,-R.z);
  c+=al*rc*(m==17?.85:.81);
  c+=mix(vec3(.57,.315,.147)*.86,vec3(.41,.62,.98),float(m==17))*fres*.51+vec3(.022,.045,.119)*night;
  if(m==16)c=c*vec3(.786,.61,.436)+vec3(.082,.047,.018)*(night+fres);
 }else{
  c+=refl*spec*(.124+fres*.663);
  if(m==11)c+=vec3(.06,.205,.427)*night*(.084+.7*fres)*(.64+.6*tex(p.xy*vec2(1.1,2.2)));
 }
 }
 if(room==2&&mirrorPass==0.&&m==3&&p.x< -48.95&&abs(p.y)<2.05){
  vec2 k=gl_FragCoord.xy/dimensions;
  vec3 rr=p.y>0.?texture(refl1,k).rgb:texture(refl2,k).rgb;
  c=rr*vec3(.627,.692,.789)+c*.21+vec3(.01,.011,.018)*tex(uv0*180.);
 }
 if(vox>0.){
  float occ=probe(p,N);
  c*=.275+.822*pow(occ,1.22);
  if(room==1){
   float rim=length(p.xy);
   float theta=atan(-p.x,p.y)/.292;
   float cone=exp(-sq((p.z-2.135)*1.661)-sq(fract(theta+.5)-.5)*10.);
   c+=al*cone*smoothstep(4.15,4.63,rim)*(.188+.246*occ)*vec3(1.06,1.01,.95);
   if(p.z<.022)c*=.955+.104*smoothstep(-1.5,1.3,p.x);
  }
 }
 c=c*shade+glow;
 if(room==0){
  float fog=1.-exp(-.000286*pow(max(d-23.,0.),1.071));
  c=mix(c,mix(vec3(.46,.595,.706),vec3(.018,.047,.108),night),sat(fog));
 }
 frag=vec4(c,1.);
}
