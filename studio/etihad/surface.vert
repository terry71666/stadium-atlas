#version 330
in vec3 position,normal,colour;
in vec2 texcoord;
in float type,ao;
in vec3 shift,dilate,dye;
in vec2 rotate2;
out vec3 p,n,base;
out vec2 uv;
out float shade;
flat out int m;
uniform mat4 VP;
uniform float tick;
vec3 rot(vec3 x){return vec3(x.xy*rotate2.x+vec2(-x.y,x.x)*rotate2.y,x.z);}
void main(){
 p=rot(position*dilate)+shift;
 n=rot(normal/dilate);uv=texcoord;base=dye*colour;m=int(type+.5);shade=ao;
 if(m==23 || (m==8 && abs(p.x)>33.99&&abs(p.x)<34.6&&abs(abs(p.y)-52.5)<.14&&p.z>1.12&&p.z<1.66)){
  float r=clamp((abs(p.x)-34.)/.508,0.,1.);
  p.y+=r*(.041*sin(r*8.3+p.z*5.-tick*3.67)+.019*cos(10.*p.z+r*14.-tick*5.3));
  p.z+=.027*r*cos(tick*3.67+r*9.);
 }
 gl_Position=VP*vec4(p,1.);
}
