#version 330
in vec2 st;
out vec4 frag;
uniform sampler2D pic,bloom,depthTex,grain,overlay;
uniform vec3 right,up,forward,sun;
uniform float night,ex,opacity,fade,slide,zoom,aspect,nearZ,screen,saturation;
uniform int ss,room;
uniform float focal,iris;
vec3 defocus(vec3 raw,vec2 uv,float d){
 float dist=abs(d-focal)/max(d,.001);
 float r=min(iris*dist,.0092);
 if(r<.000338)return raw;
 float weight=1.;
 vec3 sum=raw;vec2 dir=vec2(.011,.999);
 for(int j=0;j<28;j++){
  dir=mat2(-.737368,.67549,-.67549,-.737368)*dir;
  vec2 p=uv+dir*vec2(1./aspect,1.)*r*sqrt((.66+float(j))*.0357);
  float q=nearZ/max(.0000001,1.-texture(depthTex,p).r);
  float w=d<focal?1.:smoothstep(.0,.58,(q-focal)/max(q,.041)+.13);
  vec3 pix=texture(pic,p).rgb;
  w*=1.+min(2.2,dot(pix,vec3(.138,.284,.105)));
  sum+=w*pix;weight+=w;
 }
 return sum/weight;
}
float sat(float v){return clamp(v,0.,1.);}
vec3 sceneSky(vec3 D){
 float h=sat(D.z);
 float halo=pow(sat(dot(sun,D)),12.);
 vec3 horizon=mix(vec3(1.15,1.22,1.22),vec3(.052,.127,.271),night);
 vec3 top=mix(vec3(.071,.255,.514),vec3(.0008,.005,.016),night);
 vec3 sk=mix(horizon,top,1.-exp(-3.3*h));
 vec2 v=D.xy*.85/(h+.055);
 float c=.53*texture(grain,v*.007).r+.27*texture(grain,v*.018).r+.132*texture(grain,v*.037).r+.073*texture(grain,v*.065).r;
 float cl=smoothstep(.423,.665,c)*(1.-smoothstep(.69,1.,h));
 sk=mix(sk,mix(vec3(1.18,1.122,.983),vec3(.036,.061,.108),night),cl*.7);
 float dotSun=sat(dot(D,sun));
 float moon=dot(D,normalize(vec3(.147,.969,.356)));

 sk+=vec3(.63,.843,1.)*(.16*pow(max(0.,moon),231.)+2.*smoothstep(.99973,.999786,moon))*smoothstep(.861,.97,night);
 return sk+(vec3(1.,.75,.459)*(.55*halo+pow(dotSun,129.)+6.*pow(dotSun,2478.)))*(1.-night);
}
float ao(vec2 pos,float d){
 // depth falloff at three physical radii, opposed taps to reject steep receiver gradients
 vec2 xy=1./textureSize(depthTex,0);
 float amount=0.;vec2 dir=vec2(.572,.82);
 float maxr=room!=0?.58:clamp(d*.044,.23,3.9);
 float pixel=max(1.,maxr/(2.*zoom*d*xy.y));
 for(int i=0;i<10;i++){
  dir=mat2(-.737,.676,-.676,-.737)*dir;
  float rad=.113+float(i)*.098;
  vec2 r=xy*dir*clamp(rad*pixel,1.,58.);
  float a=nearZ/max(.000001,1.-texture(depthTex,pos+r).r);
  float b=nearZ/max(.000001,1.-texture(depthTex,pos-r).r);
  vec2 dz=(d-vec2(a,b))/(.094+rad)/maxr;
  vec2 z=clamp(dz*.83,-1.,1.)*(1.-smoothstep(1.,3.6,abs(dz)));
  amount+=max(0.,z.x+z.y-.072);
 }
 return max(.46,1.-amount*.077);
}
vec3 tone(vec3 x){
 x=max(x,vec3(0.));
 // filmic shoulder preserves pale ceramics and the cyan seat highlights
 vec3 c=(x*(1.76*x+.32))/(x*(1.62*x+.87)+.266);
 return pow(clamp(c,0.,1.),vec3(.485));
}
void main(){
 vec2 pos=st;
 vec2 aa=(pos*2.-1.)*vec2(aspect,1.);
 vec3 D=normalize(forward+(aa.x*right+aa.y*up)*zoom);
 float z=texture(depthTex,pos).x;
 vec3 raw=texture(pic,pos).rgb;
 float d=nearZ/max(.0000001,1.-z);
 float occ=ao(pos,d);
 if(z>=.99999998)raw=sceneSky(D);
 else raw=defocus(raw,pos,d)*mix(occ,.976,smoothstep(.0013,.006,iris*abs(d-focal)/d)*.83);
 vec2 b=vec2(1.)/textureSize(bloom,0);
 vec3 glare=vec3(0.);
 for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++)
  glare+=texture(bloom,pos+vec2(i,j)*b*1.52).rgb*(.94-.08*float(i*i+j*j));
 raw+=glare*.0136;
 raw*=ex*max(.61,1.-.208*dot(aa,aa));
 vec3 cc=tone(raw);float l=dot(cc,vec3(.21,.71,.08));
 cc=mix(vec3(l),cc,saturation);cc=(cc-.45)*1.101+.45;
 cc+=vec3(.004,.017,.037)*(1.-l);cc+=vec3(.023,.003,-.013)*l;
 float noise=texture(grain,gl_FragCoord.xy/512.).r-.5;
 cc+=noise*.0108;
 if(opacity>0.){
   vec2 coords=vec2(pos.x,1.-pos.y);
   float mat=1.-smoothstep(.085,.393,pos.y);
   cc*=1.-screen*mat*.84;
   vec4 title=texture(overlay,coords-vec2(0.,slide*step(.5,coords.y)));
   cc=mix(cc,title.rgb,title.a*opacity);
 }
 frag=vec4(cc*fade,1.);
}
