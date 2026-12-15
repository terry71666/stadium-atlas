#include <stdint.h>
#include <stddef.h>
typedef struct {float x,y,z;} V;
typedef struct {V p;float near;V dir;float time;float far;uint32_t mask,id,flags;} Ray;
typedef struct {Ray ray;V n;float u,v;uint32_t prim,geom,inst,extra[8];} Hit;
typedef void (*intersector)(void*,void*,void*);
static inline float minf(float a,float b){return a<b?a:b;}
static inline float maxf(float a,float b){return a>b?a:b;}
__declspec(dllexport) void ao(void* scene,intersector fn,V* pts,float* output,int first,int last,V* directions,int count,float radius){
 _Alignas(32) Hit hit;
 for(int i=first;i<last;i++){
  unsigned j=0; V p=pts[i];float a[6]={0.f},w[6]={.00001f,.00001f,.00001f,.00001f,.00001f,.00001f};
  V *d=directions+((i*0x1f123bb5u)>>26)*count;
  for(int k=0;k<count;k++){
   V r=d[k]; hit.ray=(Ray){p,.001f,r,0.f,radius,0xffffffffu,0u,0u};hit.geom=0xffffffffu;
   fn(scene,&hit,NULL);
   float v=minf(hit.ray.far/radius,1.f);
   float flux=1.f-(1.f-v)*(1.f-v);
   if(hit.geom!=0xffffffffu && hit.ray.far<.006f)flux=.015f;
   j=(r.x<0);a[j]+=__builtin_fabsf(r.x)*flux;w[j]+=__builtin_fabsf(r.x);
   j=2+(r.y<0);a[j]+=__builtin_fabsf(r.y)*flux;w[j]+=__builtin_fabsf(r.y);
   j=4+(r.z<0);a[j]+=__builtin_fabsf(r.z)*flux;w[j]+=__builtin_fabsf(r.z);
  }
  for(int k=0;k<6;k++)output[6*i+k]=a[k]/w[k];
 }
}
