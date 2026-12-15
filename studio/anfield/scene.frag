#version 330
in vec3 p,n,col;
in vec2 uv;
flat in int kind;
out vec4 frag;
uniform vec3 eye,sun;
uniform mat4 lightVP;
uniform sampler2DShadow shadowMap;
uniform sampler2D atlas,noiseMap;
uniform int room;
uniform float exposure;
float noise(vec2 coord){return texture(noiseMap,coord/512.).r;}
float shadow(vec3 P,vec3 N){
 vec3 t=(lightVP*vec4(P+.048*N,1.)).xyz*.5+.5;
 if(max(abs(t.x-.5),abs(t.y-.5))>.495)return 1.;
 float ret=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)
 ret+=texture(shadowMap,t+vec3(vec2(i,j)*.000294,-.00014));
 return ret/9.;
}
float sq(float a){return a*a;}
//EXTERIOR
void main(){
 vec3 v=eye-p;
 float dist=length(v);
 v=normalize(v);
 vec3 N=length(n)>.001?normalize(n):vec3(0.,0.,1.);
 if(dot(v,N)<0.)N*=-1.;
 vec3 base=col;
 float grain=0.;
 if(kind==1||kind==7){vec4 mapped=texture(atlas,uv);if(mapped.a<.47)discard;base*=mapped.rgb;}
 if(kind==2){
  float fleck=(noise(p.xy*.83)-.5)*.069+(noise(p.xy*5.)-.5)*.086+(noise(p.xy*54.)-.5)*.41+(noise(p.xy*251.)-.5)*.54;
  float roll=.985+.022*cos(p.x*.92)+.012*cos(p.y*1.244);
  base*=roll+fleck;
  base*=mix(vec3(.74,.89,.86),vec3(1.05,1.,.93),smoothstep(-38.,-10.,p.x)*smoothstep(38.,18.,p.x));
 }
 if(kind==4){
  base*=.93+.1*noise(p.xy*.63)+.042*noise(p.xy*5.);
  base*=.94+.06*smoothstep(.1,.29,abs(fract((abs(p.x)>abs(p.y)?p.x:p.y)*2.)-.5)+fwidth(p.x)+fwidth(p.y));
 }
 if(kind==5){
  vec2 st=vec2(p.x+p.y,p.z)*vec2(3.8,10.7);
  st.x+=floor(st.y)*.5;
  base*=.91+.18*noise(floor(st))+.065*noise(st*1.79);
 }
 if(kind==8||kind==9)base*=.94+.14*noise(p.xy*11.)+.33*(noise(p.xy*230.)-.5);
 float up=N.z, sky=.5+.5*up;
 float fres=pow(1.-clamp(dot(N,v),0.,1.),4.);
 vec3 c=base;
 bool tunnel=p.x< -38.17&&p.x> -58.5&&abs(p.y)<2.23&&p.z<3.62;
 if(kind>=11 && kind<=17){c=extlight(base,N,v,p,kind);}
 else if(room==1){
  float rad=max(abs(p.x)-.2,abs(p.y));
  vec2 wall=abs(p.x)-.2>abs(p.y)?vec2(abs(p.x)-.2,p.y):vec2(abs(p.y),p.x+.484);
  float side=abs(fract((wall.y+.484)/.968)-.5)*2.;
  float z=p.z;
  vec3 l=normalize(vec3(clamp(p.xy*1.025,vec2(-1.75),vec2(1.75)),3.15)-p);
  float ndl=max(0.,dot(l,N));
  float lit=.454+.258*ndl+.204*sky+.1*max(0.,dot(-N.xy,normalize(p.xy+.001)));
  float back=exp(-sq((rad-3.21)*8.));
  float strip=exp(-sq((rad-3.074)*7.))*exp(-sq((z-2.128)*1.73));
  float bin=smoothstep(2.87,3.2,rad);
  lit+=.127*strip+.209*back+.099*exp(-sq((z-1.6)*1.3));
  if(z>.63 && z<2.25 && rad>2.99){
   float occ=smoothstep(.714,.413,side)*smoothstep(.96,1.20,z)*smoothstep(2.17,2.01,z);
   lit-=.39*occ*smoothstep(3.153,3.213,rad);
   lit-=.248*smoothstep(.791,.997,side);
   lit+=.084*exp(-sq((z-2.07)*8.));
  }
  lit*=1.-.34*smoothstep(.63,.35,z)*smoothstep(2.43,2.9,rad);
  lit*=1.-.31*exp(-sq((rad-2.57)*8.))*exp(-z*10.);
  if(z<.04){
   if(kind==8){
    vec2 uvwood=p.xy*vec2(5.41,.9);uvwood.y+=floor(uvwood.x)*.4341;
    float seam=smoothstep(.465,.501,max(abs(fract(uvwood.x)-.5),abs(fract(uvwood.y)-.5)));
    base*=.917+.15*noise(floor(uvwood))+.112*(noise(vec2(p.x*121.,p.y*4.+p.x*2.4))-.5)-.19*seam;
   }
   lit*=1.-.36*smoothstep(1.98,3.01,rad);
  }
  if(z>2.87)lit+=.27*exp(-sq((p.x/2.5)))*.9;
  c=base*lit*vec3(1.027,.992,.975);
  c+=vec3(1.,.968,.947)*(.022*fres+.061*pow(max(.0,dot(normalize(l+v),N)),26.));
  if(kind==8)c+=vec3(.111,.105,.097)*exp(-sq((rad-1.07)*.92));
 }else if(tunnel){
  float a=abs(p.y);
  float z=p.z;
  if(a>1.43&&a<1.52&&z>.185){
   vec2 t=p.xz*vec2(92.,31.);
   vec2 rag=abs(fract(t)-.5);float f=smoothstep(.4,.7,fwidth(t.x));
   float printInk=step(.31,noise(floor(t)))*smoothstep(.45,.17,rag.x)*smoothstep(.36,.28,rag.y);
   base*=1.-.126*mix(printInk,.32,f);
  }
  bool approach=p.x< -49.53;
  float lum=.29+.37*sky+.49*exp(-sq((z-2.63)*1.16)-sq(p.y*.95));
  if(approach){
   lum+=.12*max(0.,-N.x)+.18*exp(-sq((p.x+49.63)*2.));
   lum+=.21*exp(-sq((a-1.09)*2.4))*smoothstep(1.2,3.18,z);
   if(z<.05)lum=.78-.26*a*.24;
   if(abs(p.x+49.642)<.008)lum=1.02;
   c=base*lum*vec3(1.,1.,.99);
  }else{
   float pitch=smoothstep(-46.,-38.,p.x);
   lum=.344+.42*pitch+.18*sky+.135*sin((p.x+48.)*.93)*exp(-sq(z-2.));
   lum+=.27*smoothstep(-43.49,-43.,p.x);
   lum-=.19*exp(-z*5.)*smoothstep(1.15,1.48,a);
   c=base*lum*vec3(1.1,.933,.904);
   c+=vec3(.106,.007,.009)*smoothstep(1.6,2.4,z);
   if(kind==8)c+=vec3(.08,.045,.031)*fres;
  }
 }else{
  float vis=shadow(p,N);
  float ndl=max(0.,dot(N,sun));
  float w=max(abs(p.x)/39.,abs(p.y)/56.);
  float bowl=smoothstep(1.62,1.01,w);
  float field=smoothstep(1.1,.94,w)*smoothstep(5.,.1,p.z);
  float side=abs(p.x)>abs(p.y)*.71?abs(p.x)-39.:abs(p.y)-56.;
  vec3 flood=normalize(vec3(-p.x,-p.y,31.-p.z));
  float toward=max(0.,dot(flood,N));
  float gloss=pow(max(0.,dot(N,normalize(flood+v))),24.);
  float seat=(.729+.25*toward+.139*sky)*(.658+.342*bowl);
  seat*=1.-.249*smoothstep(17.,32.,p.z);
  seat+=.041*sin(p.x*.219+p.y*.145)+.021*sin(p.x*.62+p.y*.38);
  float lux=mix(seat,1.099,field);
  if(base.r>base.g*1.86&&p.z>1.)lux*=1.-.13*exp(-sq((p.z-14.)/3.));
  c=base*lux*vec3(1.027,1.031,1.054);
  c+=vec3(.042,.047,.06)*fres+vec3(.079,.093,.147)*gloss;
  c+=.021*vis*ndl;
  if(kind==4)c=c*.53*vec3(1.08,.965,.94);
  if(kind==10)c=base*.56+.18*vec3(.9,.95,1.)*(.5+.48*noise(floor(p.xy*.42)))*exp(-sq((w-.988)*5.9));
  if(kind==6)c=base*.33+vec3(.124,.132,.184)*(.4+fres+.7*noise(p.xy));
  if(kind==7)c=base*1.35+.041;
  if(kind==18){
   float seatY=abs(p.y);float row=step(41.01,-p.x);
   float lift=p.z-row*.487-.185;
   float mid=abs(fract((seatY-3.072)/.844+.5)-.5);
   float u=mod(-p.x-39.867,1.2)-.6;
   float skin=noise(vec2(p.y*238.,p.z*226.+p.x*43.))-.5;
   vec3 L=normalize(vec3(11.,-.41,19.));
   float V=max(.0,dot(normalize(v+L),N));
   float sat=.633+.224*sky+.232*max(.0,dot(N,L))+.094*exp(-sq((lift-1.25)*3.5));
   if(lift<.66)sat*=.55+.53*smoothstep(.06,.517,lift);
   if(lift>.59&&lift<1.31)sat*=1.-.136*exp(-sq((mid-.209)*17.));
   sat*=1.-.34*smoothstep(.88,1.,row)*smoothstep(.95,.34,lift);
   c=base*vec3(1.014,.951,.905)*(sat+.086*skin);
   c+=vec3(.242,.217,.223)*pow(V,23.)*(.85+skin*.47);
   c+=vec3(.126,.145,.172)*fres;
   c*=1.-.298*exp(-sq((mid-.221)*18.))*exp(-sq((lift-.843)*2.67));
   c+=vec3(.079,.025,.022)*smoothstep(.0,1.2,lift)*sky;
   if(p.x> -40.1&&p.z<.2)c*=.8+.12*sin(p.y*1.78);
  }
  if(kind==19)c=base*(.933+.179*N.x+.093*N.z);
  if(kind==1 && p.x< -40.02 && p.x> -42.28 && abs(p.y)>2.4 && abs(p.y)<15.78 && p.z<2.2)c*=1.08;
  if(kind==2){
   float stripes=smoothstep(.36,.62,fract((p.x+34.)/11.333));
   float turf=.927+.086*stripes+.03*(noise(p.xy*.14)-.5);
   float pitchLight=.94+.125*exp(-sq(p.x/24.)-sq((p.y+4.)/37.));
   c=base*vec3(1.318,1.189,1.034)*pitchLight*turf;
   c*=1.-.43*exp(-dot(p.xy+vec2(33.47,49.94),p.xy+vec2(33.47,49.94))*72.);

   vec2 xy=abs(p.xy);
   float dx=fwidth(p.x),dy=fwidth(p.y);
   float ds=min(abs(xy.x-34.),abs(xy.y-50.5));
   float sep=min(34.-xy.x,50.5-xy.y);
   if(sep>=-.3) {
    ds=min(ds,xy.y);
    ds=min(ds,abs(length(xy)-9.15));
    float pen=length(xy-vec2(0.,39.5));
    if(xy.y<=34.)ds=min(ds,abs(pen-9.15));
    for(int b=0;b<2;b++){
     float w=b==0?9.16:20.16;
     float y=b==0?45.:34.;
     ds=min(ds,abs(max(xy.x-w,y-xy.y)));
    }
    float diff=clamp(max(dx,dy),.03,2.5);
    float amt=(1.-smoothstep(.04,.09+diff*.62,ds))*clamp(.167/diff,.17,1.);
    c=mix(c,vec3(.95,.967,.936),amt*.90);
   }
   c+=vec3(.06,.068,.026)*fres;
   c*=.94+.1*exp(-sq(p.y/42.));
  }
 }
 if(kind==20||kind==2||kind==0){
  vec2 rel=p.xy+vec2(33.47,49.94);
  if(length(rel)<.8 && p.z<.17){
   if(kind==20){
    c=base*mix(.654,1.119,smoothstep(.0,.026,p.z))*(.872+.241*noise(p.xy*456.));
   }
   float occlusion=.58*exp(-dot(rel,rel)*55.)+.31*exp(-dot(rel,rel)*332.);
   c*=1.-occlusion;
   c*=1.-.29*exp(-dot(rel+vec2(-.117,.034),rel+vec2(-.117,.034))*54.);
  }
 }
 if(kind==21){
  vec3 local=p-vec3(-33.47,-49.94,.1095);
  vec3 r=normalize(local);
  vec3 b=normalize(.872*r+.128*N);
  vec3 L=normalize(vec3(.47,.51,.733));
  vec3 R=normalize(vec3(-.86,-.24,.41));
  float f1=max(dot(L,b),0.),f2=max(dot(R,b),0.);
  float ao=.46+.54*smoothstep(.0,.105,p.z);
  float micro=noise((local.xy+local.z*vec2(.41,.865))*937.);
  float seam=smoothstep(.1102,.1134,length(local));
  vec3 grain=vec3(.052*(micro-.5));
  c=(base+grain)*(.405+.481*f1+.236*f2+.103*b.z)*ao*(.79+.21*seam);
  c+=vec3(.027,.062,.014)*max(.0,-b.z);
  c+=vec3(.103,.114,.123)*(.59+micro)*pow(max(dot(normalize(L+v),b),0.),24.);
  c+=vec3(.25,.25,.25)*pow(max(dot(normalize(R+v),b),0.),52.)+.086*pow(1.-abs(dot(b,v)),3.);
 }
 if(kind==3)c=base*(room==1?1.52:(tunnel?2.16:((p.z>25.&&N.z>-.4)?6.9:2.33)));
 if(kind==23)c=base*4.4;
 if(kind==22)c=base*(.31+.126*sky+.09*cos(.4*p.x+.119*p.y))*vec3(.89,.97,1.22);
 if(eye.z>44.&&room==0){
  vec2 xy=abs(p.xy);
  float rim0=max(xy.x/39.,xy.y/56.);
  float stadium=smoothstep(1.27,.86,rim0);
  float pool=mod(p.x+3.64,13.8)-6.9;float column=mod(p.y+6.42,17.76)-8.88;
  vec2 dxy=abs(xy-vec2(109.,121.));
  float amber=exp(-sq(pool/4.4)-sq(dxy.y/5.1))+exp(-sq(column/4.6)-sq(dxy.x/5.9));
  if(kind==9 || p.z<-1.2)c*=.21+.124*noise(floor(p.xy*.83));
  if(kind==0&&rim0>1.37)c*=.342;
  if(kind==4&&N.z>.1){
   c*=.72+.14*cos(p.x*.22+p.y*.126);
   c+=vec3(.021,.032,.049)*noise(p.xy*.27);
  }
  if(kind==10)c*=.84;
  if(p.z<14.5 && rim0>1.5)c+=vec3(.336,.175,.059)*amber;
  if(kind==2)c*=vec3(1.076,1.113,1.066);
  if(rim0<1.74&&p.z>25. && kind!=3){
    float glow=exp(-sq((rim0-1.)*17.));
    c+=vec3(.096,.108,.171)*glow;
  }
 }
 c*=exposure;
 if(room==0&&p.z<1. && abs(p.x)<34.2&&abs(p.y)<50.75&&kind==0&&col.b>.78&&p.z<.035)c*=1.19;
 float fog=1.-exp(-max(0.,dist-12.)*.00143-max(0.,dist-178.)*.0029);
 if(eye.z>44.)c=mix(c,vec3(.058,.079,.109),fog*.685);
 else c=mix(c,mix(vec3(.233,.268,.305),vec3(.385,.396,.412),pow(max(0.,dot(-v,sun)),3.)),fog);
 if(any(isnan(c))||any(isinf(c)))c=base*.36;
 frag=vec4(c,1.);
}
