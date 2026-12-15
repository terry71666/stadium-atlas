from render import *
import bisect
# Each transition lands on one of the 128-bpm pulse points. 192 pulses.
@dataclass
class Stop:
 cn:str
 en:str
 zh:str
 detail:str
 a:tuple
 b:tuple
 p:tuple
 q:tuple
 lens:tuple
 mood:tuple
 zone:str
 ex:float
 bend:tuple
 beats:int
 roll:float
route=[]
def shot(cn,en,zh,detail,a,b,p,q,lens,mood=0,zone='stadium',ex=1,bend=(0,0,0),beats=8,roll=0):
 route.append(Stop(cn,en,zh,detail,a,b,p,q if q else p,(lens,lens) if np.isscalar(lens) else lens,(mood,mood) if np.isscalar(mood) else mood,zone,ex,bend,beats,roll))
shot('伊蒂哈德球场','Etihad Stadium','自 2003 年起，这里就是曼城的主场。','Manchester City have called this stadium home since 2003.',
 (136,-284,303),(45,-234,259),(0,4,-18),(0,0,-3),(67,68),(.46,.34),'all',.86,(8,-2,4),10,-.032)
shot('东看台入口','East Reception','沿螺旋坡道之间的玻璃门厅走近球场。','The glass reception sits between two of the stadium’s helical ramps.',
 (144,-8,13.2),(131.15,1.25,10.23),(97,-1.5,22),(96,.1,23.16),(76,81),(.42,.47),'plaza',.94,(0,-1.2,.35),8)
shot('孔帕尼','Vincent Kompany','东侧广场上，曼城队长张开双臂庆祝。','Welded steel plates form the silhouette of City’s captain, arms outstretched.',
 (145.6,-2.83,7.71),(144.93,1.62,7.34),(135,0,8.59),(135,0,9.04),(58,56),(.618,.69),'plaza',.94,(.41,0,0),6)
shot('大卫·席尔瓦','David Silva','席尔瓦一脚控球，身体微微前倾。','A ball under one foot captures Silva’s close control.',
 (132.72,52.89,7.66),(132.9,48.84,7.92),(126,49,8.34),(126,49,8.95),(61,63),(.49,.64),'plaza',1.,(.22,0,.05),6)
shot('阿圭罗','Sergio Agüero','2012 年 5 月 13 日，93 分 20 秒的夺冠进球。','The shirt held high recalls the title-winning goal at 93:20 on 13 May 2012.',
 (134.27,-53.41,7.32),(133.64,-49.43,7.26),(126,-49,8.93),(126,-49,9.27),(56,55),(.85,1.),'plaza',1.15,(.27,0,-.15),8)
shot('西侧传奇群雕','Bell · Lee · Summerbee','科林·贝尔、弗朗西斯·李与迈克·萨默比的青铜群雕。','The west garden honours Colin Bell, Francis Lee and Mike Summerbee in bronze.',
 (-147.52,2.87,8.54),(-146.586,-1.07,7.84),(-132,0,9.06),(-132,0,9.38),(54,55),(.17,.23),'plaza',1.02,(-.35,0,0),8)
shot('曼城博物馆','Manchester City Museum','在梅德洛克广场的博物馆，重温曼城的夺冠历程。','The Manchester City Museum Experience is in Medlock Square.',
 (-1.67,-5.22,1.781),(.66,-4.072,1.247),(0,2.67,1.896),(0,2.77,1.902),(76,75),0,'museum',1.34,(.06,-.24,-.124))
shot('三冠王之夜','The Treble  ·  2022/23','英超、足总杯、欧冠，三座奖杯属于同一个赛季。','The Premier League, FA Cup and Champions League in one season.',
 (-.724,.268,1.627),(.468,.637,1.815),(0,2.73,1.626),(0,2.73,1.67),(48,49),0,'museum',1.21,(0,-.04,0),6)
shot('新闻发布厅','Press Conference Room','从记者席望向赛后发布会的长桌。','The view from the media seats towards the press desk.',
 (2.21,-3.71,2.356),(-.467,-1.37,1.64),(-.488,4.632,.81),(-.19,4.91,1.087),(68,63),0,'press',1.11,(.32,0,.13),6)
shot('主队更衣室','Home Dressing Room','圆形更衣室里，球衣围绕着地面的曼城队徽。','A ring of shirts circles the City crest in the home dressing room.',
 (-1.8,-3.56,1.696),(1.25,-3.744,2.217),(.2,2.1,1.42),(-.16,2.61,1.205),(91,86),0,'locker',1.02,(0,-.25,-.11),10)
shot('天蓝战袍','Home Kit  ·  2026/27','谢尔基、福登和哈兰德的球衣依次挂在一起。','The 2026/27 outfield shirts, from Cherki and Foden to Haaland.',
 (-2.66,1.541,1.528),(-.87,2.831,1.736),(-1.74,4.691,1.697),(-.049,4.804,1.689),(72,58),0,'locker',1.,(.22,.15,.06),8)
shot('哈兰德 · 9 号','Erling Haaland  ·  9','渐变天蓝主场球衣，白色英超印字。','Sky blue shading and white league lettering on the number nine shirt.',
 (.357,3.016,1.634),(-.196,3.311,1.947),(0,4.709,1.911),(0,4.68,1.979),(64,60),0,'locker',1.,(.04,0,.04),6)
shot('球员通道俱乐部','The Tunnel Club','隔着餐厅的单向玻璃，可以看见球员走过通道。','One-way glass lets guests look into the players’ tunnel.',
 (-55.38,2.245,1.866),(-52.527,2.389,1.523),(-53.44,9.889,1.628),(-53.68,10.11,1.673),(78,74),0,'club',1.25,(.04,.19,.01),6)
shot('玻璃球员通道','Players’ Tunnel','穿过两侧的单向玻璃，前方就是球场。','The mirrored tunnel leads directly to the touchline.',
 (-57.626,-.391,1.547),(-50.739,.051,1.592),(-49.,0,1.2),(-39.,0,1.594),(82,79),.207,'tunnel',1.,(0,.124,.044),10)
shot('走向草坪','Walkout','从科林·贝尔看台下方出场，正对东看台。','Walk out from the Colin Bell Stand facing the East Stand.',
 (-50.739,.051,1.592),(-36.93,.071,1.652),(-39.,0,1.594),(19.,0,10.38),(79,94),(.207,.243),'tunnel',1.,(0,-.047,-.036),10)
shot('场边替补席','The Dugouts','镜头回到西侧，深蓝色座椅一字排开。','Two rows of navy seats line the technical area on the west side.',
 (-36.898,-2.384,1.378),(-36.941,-7.264,1.131),(-40.82,-6.885,1.161),(-40.546,-10.826,1.316),(72,73),.316,'stadium',1.02,(.39,0,.03))
shot('东看台','East Stand','东看台的白色座椅，拼出巨大的 CITY。','White seats spell CITY across the East Stand.',
 (-61.47,-24.631,22.635),(-60.232,1.883,20.79),(32,-8,11),(38,0,11.6),(86,84),(.17,.3),'stadium',.961,(.87,-.01,.518))
shot('东南角旗区','The Corner Flag','角旗旁，沿边线回望整座球场。','At the south-east corner, the touchline stretches away.',
 (35.327,-54.167,.664),(33.592,-54.825,1.068),(34,-52.5,1.02),(34.021,-52.203,1.091),(68,71),(.23,.36),'stadium',1.,(.02,-.245,.09),6)
shot('南看台','South Stand','从草坪望向南端的三层看台。','Across the pitch, three tiers rise behind the south goal.',
 (4.3,-34.245,1.216),(-1.723,-41.736,.899),(.56,-58.961,5.051),(0,-55.773,4.675),(72,82),(.39,.57),'stadium',1.,(0,1,.36),6)
shot('科林·贝尔看台','Colin Bell Stand','西看台以曼城传奇中场科林·贝尔命名。','The west stand bears the name of City midfielder Colin Bell.',
 (56.1,-20.1,18.36),(55.36,5.76,17.59),(-42.,-8.,12),(-42.,5.,10.122),(82,83),(.52,.685),'stadium',1.,(-.67,0,1.),6)
shot('瓜迪奥拉看台','The Pep Guardiola Stand','扩建后的北看台，上层是一整片连续的座席。','The expanded north end has one continuous upper tier.',
 (-16.31,-47.75,8.32),(8.4,-41.823,5.316),(0,58.9,9.63),(0,60.2,13.4),(76,71),(.65,.851),'stadium',1.,(.1,-.6,.37),8)
shot('门线之内','Between the Posts','从球网背后，望向另一端的球门。','From the back of the net, look down the length of the pitch.',
 (-2.837,-54.284,1.278),(-3.113,-51.852,.816),(-3.602,-52.011,1.425),(-3.15,-48.328,1.662),(89,93),(.87,.992),'stadium',.99,(-.102,-.38,.103),6)
shot('蓝月之夜','Under the Floodlights','从上层看台，俯瞰灯光下的球场。','The Etihad under floodlights from high in the stands.',
 (-63.7,-62.732,30.981),(-44.1,-68.54,30.03),(-5,-9,2),(-2,-13,2),(91,88),1.,'stadium',1.,(1,-1,1.),8,-.024)
shot('伊蒂哈德球场','Etihad Stadium','曼彻斯特 · 英格兰','Manchester · England',
 (23,-57,171),(2,-20,304),(0,3,0),(0,3,0),(58,65),(.97,1),'all',1.16,(4,-1,4),10,.04)
shot('绝杀时刻','93:20  ·  13 May 2012','补时逆转，曼城以净胜球优势夺得首座英超冠军。','A stoppage-time winner earned City a first Premier League title on goal difference.',
 (-.49,2.61,2.12),(.096,1.425,1.864),(0,-6.21,2.35),(0,-6.21,2.34),(79,84),0,'museum',1.36,(.1,0,0),4)
route.insert(5,route.pop())
shot('中圈开球点','Centre Spot','在球场正中心，沿中线望向球员通道。','A close look along the halfway line towards the players’ tunnel.',
 (.71,-.363,.217),(.532,.373,.145),(0,0,.118),(0,0,.125),(55,58),(.381,.386),'stadium',1.08,(.079,0,-.021),6)
route.insert(19,route.pop())
def timeline():
 global cuts
 cuts=np.rint(np.r_[0,np.cumsum([s.beats for s in route])]*(2700/sum(s.beats for s in route))).astype(int)
timeline()
def moving(k,u):
 s=route[k]
 def ease(x):return x*.588+.412*(3*x*x-2*x**3)
 if k in (14,15):w=u
 else:w=ease(u)
 mix=lambda a,b:(1-w)*np.array(a)+w*np.array(b)
 eye=mix(s.a,s.b)+np.array(s.bend)*4*w*(1-w)
 return Cam(eye,mix(s.p,s.q),float(mix(*s.lens)),float(mix(*s.mood)),s.zone,s.ex,s.roll*(1-1.67*w))
def when(t):
 f=t*30;k=max(0,min(len(route)-1,bisect.bisect_right(cuts,f+.00001)-1));return k,max(0,min(1,(f-cuts[k])/(cuts[k+1]-cuts[k])))
def follow(t):return moving(*when(t))
if __name__=='__main__':
 print('total beats',sum(s.beats for s in route),cuts)
 e=Engine(324,576,1)
 ids=range(len(route)) if len(sys.argv)<2 else [int(s) for s in sys.argv[1].split(',')]
 for u in (0,.5,.999):
  ims=[]
  for i in ids:
   cam=moving(i,u);im=e.photo(cam)
   ims.append((i,im))
   im.save(D/f'c{i}-{int(round(u*2))}.jpg',quality=90)
  sheet(ims,D/f'pass{int(round(u*2))}.jpg',6,197)

