#version 300 es
precision highp float;
precision highp int;
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 color;
layout(location=3) in vec2 st;
layout(location=4) in vec3 offset;
layout(location=5) in vec3 tint;
uniform mat4 VP;
uniform int mode,room,seats;
uniform float tick;
out vec3 p,n,col;
out vec2 uv;
flat out int kind;
void main(){
 p=position+(seats==1?offset:vec3(0.));
 n=normal;
 col=color*(seats==1?tint:vec3(1.));
 uv=st;kind=mode;
 if(kind==19){
  float r=clamp(abs(abs(p.x)-34.)/.478,0.,1.);
  float phase=r*7.-tick*4.26+(p.z-1.387)*4.7;
  p.y+=r*(.058*sin(phase)+.017*cos(1.71*phase+.77));
  p.z+=r*.023*sin(phase+1.73);
  n=normalize(vec3(.95*cos(phase)*r,1.,.276*sin(phase)));
 }
 vec3 loc=p+(room==1?vec3(-65.,-8.,.1):vec3(0.));
 gl_Position=VP*vec4(loc.x,loc.z,-loc.y,1.);
}
