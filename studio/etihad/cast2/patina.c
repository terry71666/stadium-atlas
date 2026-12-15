#include <stdint.h>
#include <stddef.h>
#include <math.h>
typedef struct {float x,y,z;} V;
typedef struct {V p;float near;V dir;float time;float far;uint32_t mask,id,flags;} Ray;
typedef struct {Ray ray;V n;float u,v;uint32_t prim,geom,inst,extra[8];} Hit;
typedef void (*intersector)(void*,void*,void*);
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline V add(V a,V b,float t){return (V){a.x+t*b.x,a.y+t*b.y,a.z+t*b.z};}
static inline float maxf(float a,float b){return a>b?a:b;}
static inline float minf(float a,float b){return a<b?a:b;}
__declspec(dllexport) void patinate(void* scene,intersector fn,V* pts,V* normals,V* output,int first,int last,V* directions,int count,V* lamps){
 _Alignas(32) Hit hit;
 for(int i=first;i<last;i++){
  V n=normals[i];V p=add(pts[i],n,.00032f);
  float light=0.f,total=.00001f,sun=0.f,rim=0.f,la=.00001f,lb=.00001f;
  V *d=directions+((i*0x1f123bb5u)>>26)*count;
  for (int k=0;k<count;k++){
   V r=d[k];float w=dot(r,n);if(w<.015f)continue;
   hit.ray=(Ray){p,.00021f,r,0.f,.61f,0xffffffffu,0u,0u};hit.geom=0xffffffffu;
   fn(scene,&hit,NULL);
   float t=hit.ray.far;float v=minf(1.f,t/.37f);
   float flux=1.f-(1.f-v)*(1.f-v);
   flux=hit.geom==0xffffffffu?1.f:(.63f*flux+.37f*minf(1.f,t/.048f));
   light+=w*flux;total+=w;
   float da=maxf(0.f,dot(lamps[0],r)),db=maxf(0.f,dot(lamps[1],r));
   float wa=da*da*da*da*w,wb=db*db*db*db*w;
   sun+=wa*flux;rim+=wb*flux;la+=wa;lb+=wb;
  }
  float ao=light/total;
  output[i]=(V){ao,(sun+.13f*ao)/(la+.13f),(rim+.13f*ao)/(lb+.13f)};
 }
}
