from craft import *
import art,pitch,stadium,outside,importlib.util
def make():
 art.prepare()
 for s in ['stadium','pitch','outside','monuments','rooms','museum','matchball']:
  if importlib.util.find_spec(s):
   t=time.time();__import__(s).build();print(s,round(time.time()-t,2),flush=True)
 write()
if __name__=='__main__':make()

