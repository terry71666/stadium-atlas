#version 330
in vec2 coord;
out vec4 frag;
uniform sampler2D source,zbuf,noiseMap,overlay,bright;
uniform float gain,clock,aspect,alpha,slide,shade,invf,nearZ;
uniform vec3 rightV,frontV,upV,sun;
uniform int ss;
uniform int shot;
float depth(vec2 u){float z=textureLod(zbuf,u,0.).r;return nearZ/(1.-z*(1.-nearZ/1450.));}
float noise(vec2 p){return textureLod(noiseMap,p/512.,0.).r;}
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 sky(vec3 dir){
 float y=max(.0,dir.z);
 float mu=clamp(dot(sun,dir),0.,1.);
 vec3 c=mix(vec3(.064,.076,.102),vec3(.011,.021,.046),smoothstep(.0,.79,y));
 c+=.008*noise(dir.xy*28.)+.007*mu;
 return c;
}
void main(){
 vec2 u=vec2(coord.x,1.-coord.y);
 vec2 st=(u*2.-1.)*vec2(aspect,1.);
 vec3 ray=normalize(frontV+(rightV*st.x+upV*st.y)*invf);
 vec2 pix=1./vec2(textureSize(source,0));
 vec3 c=textureLod(source,u,0.).rgb;
 if(ss>=3){
  c=vec3(0.);
  for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++) c+=textureLod(source,u+pix*vec2(a,b),0.).rgb/9.;
 }
 vec2 anchor=(floor(u/pix)+.5)*pix;
 float d=depth(anchor);
 if(d>1200.)c=sky(ray);
 else{
  float radius=clamp(.16/max(.28,d)/invf,.003,.019);
  float ao=0.;
  float rot=6.2831*hash(gl_FragCoord.xy);
  vec2 q=vec2(cos(rot),sin(rot));
  for(int i=0;i<14;i++){
   float w=(.12+.062*float(i));
   vec2 h=radius*q*w;
   vec2 tap=round(h*vec2(1./aspect,1.)/pix)*pix;
   float t=depth(anchor+tap);
   float s=(d-t)/max(.0001,d*radius*invf);
   float t2=depth(anchor-tap);
   float s2=(d-t2)/max(.0001,d*radius*invf);
   ao+=smoothstep(.06,.45*w+.08,s)*smoothstep(4.,.39,s)*smoothstep(.015,.33,s+max(-1.,s2));
   q=mat2(-.737,.675,-.675,-.737)*q;
  }
  c*=1.-.9*ao/14.;
 }
 if(shot==14 && d<900.)c=mix(c,textureLod(source,u,3.36).rgb,.945*smoothstep(11.,14.,d));
 if(shot==3 && d>4.)c=mix(c,textureLod(source,u,3.3).rgb,.74*smoothstep(4.,12.,d));
 if(shot==16)c=mix(c,textureLod(source,u,3.27).rgb,.94*smoothstep(.38,1.78,abs(d-1.47)));
 if(shot==8)c=mix(c,textureLod(source,u,3.82).rgb,.96*smoothstep(.24,1.91,abs(d-.934)));
 if(shot==2)c=mix(c,textureLod(source,u,3.4).rgb,.88*smoothstep(.21,.89,abs(d-1.34)));
 vec3 glow=textureLod(bright,u,1.8).rgb*.27+textureLod(bright,u,3.6).rgb*.38+textureLod(bright,u,5.4).rgb*.51;
 c+=glow*vec3(1.,.94,.88)*(shot==8?.066:1.);
 if(shot>=4&&shot<=11&&shot!=8)c+=textureLod(bright,u,6.75).rgb*vec3(1.01,1.04,1.09)*1.96;
 if(shot==11){
    c+=textureLod(bright,u,4.5).rgb*vec3(.57,.697,1.)*1.23;
    c+=.082*vec3(.413,.529,.742)*exp(-dot(st,st)*1.23);
 }
 c*=1.-.18*dot(st,st);
 c=mix(vec3(dot(c,vec3(.23,.64,.13))),c,1.012);
 c=(c-.37)*1.052+.368;
 c+=vec3(-.009,.003,.027)*smoothstep(.53,0.,c.g);
 c=mix(c,1.-.20*exp(-(c-.8)*5.),step(.8,c));
 c+=.012*(hash(gl_FragCoord.xy+fract(clock*17.)*167.)-.5);
 c=clamp(c,0.,1.);
 c*=1.-shade*.74*smoothstep(.54,.87,coord.y);
 c*=1.-shade*(shot==11||shot==0?.62:.52)*smoothstep(shot==11||shot==0?.44:.262,.0,coord.y);
 vec2 o=coord-vec2(0.,slide);
 vec4 ov=texture(overlay,o);
 c=mix(c,ov.rgb,alpha*ov.a);
 frag=vec4(c*gain,1.);
}
