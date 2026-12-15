from render import *
class Detail:
 def __init__(self,cam,link,zh,en,note,story):self.cam=cam;self.link=link;self.cn=zh;self.en=en;self.zh=note;self.detail=story
def trophy(i):
 x=i*1.674
 return Cam([x+.07,.512,1.582],[x,2.717,1.56 if i else 1.735],52,.0,'museum',1.17)
def candidates():
 return [
 Cam([174,-172,12.01],[115,-124,17],72,.832,'all',1.33),
 Cam([195,-209,32],[141,-136,10],61,.793,'all',1.15),
 Cam([137,34.5,7.9],[102,26,21],73,.726,'plaza',1.07),
 Cam([131.2,31.4,14.1],[103,26,20],82,.968,'plaza',1.26),
 Cam([13.4,184,12.95],[0,139,19],75,.62,'plaza',1.09),
 Cam([-150,18,11],[-98,-2,22],63,.879,'plaza',1.04),
 trophy(-1),trophy(0),trophy(1),
 Cam([.462,3.329,1.47],[-.62,-4.55,1.56],76,0,'press',1.09),
 Cam([-53.2,9.75,1.58],[-53,1.11,1.44],82,.1,'club',1.19),
 Cam([-53.67,4.67,1.314],[-53.81,1.6,1.67],92,.08,'club',1.31),
 Cam([17.3,-75,17.11],[0,30,0],79,.94,'stadium',1.12),
 Cam([27.91,73.35,11.6],[0,0,3.4],85,.51,'stadium',1.11),
 Cam([.74,-31.44,1.73],[0,42,17],88,.98,'stadium',1.01),
 Cam([178,-182,11.46],[117,-126,18],51,.793,'all',1.19),
 Cam([195,-190,12.28],[101,-98,16],72,.68,'all',1.08),
 Cam([162,-163,22.27],[51,-77,23],57,.744,'all',1.33),
 Cam([30,192,20],[38,252,20],73,.89,'all',1.33),
 Cam([77.13,-.63,32.926],[-10.,.21,3.68],91,.847,'stadium',1.08)]
if __name__=='__main__':
 e=Engine(288,512,2)
 sheet([(i,e.photo(c)) for i,c in enumerate(candidates())],D/'extrapreview.jpg',5,181)


EXTRA=[
 Detail(Cam([197,-191,12.08],[110,-121,18.71],45,.819,'all',1.28),0,'青训学院天桥','Academy Bridge','从学院方向走上天桥，球场的螺旋坡道就在前方。','Look towards the stadium from the bridge to the City Football Academy.'),
 Detail(candidates()[2],1,'螺旋坡道','Helical Ramp','跟着天蓝色灯带向上看，坡道沿着支撑桅杆盘旋而上。','Follow the curve of the ramp as it winds around a mast supporting the roof.'),
 Detail(Cam([-127.62,.88,12],[-96.49,0,23.31],86,.75,'plaza',1.22),6,'西侧主入口','Main Reception','抬头越过玻璃门厅，就能看见科林·贝尔看台的名字。','Look above the glass doors for the name of the Colin Bell Stand.'),
 Detail(trophy(-1),8,'英超奖杯','Premier League Trophy','金色王冠下，天蓝与白色的缎带垂在杯身两侧。','A gold crown tops the league trophy, flanked by sky-blue and white ribbons.'),
 Detail(trophy(1),8,'足总杯','FA Cup','三座奖杯中，足总杯有一只独特的银色杯盖。','Of the three trophies here, the FA Cup has the distinctive silver lid.'),
 Detail(trophy(0),8,'欧冠奖杯','Champions League Trophy','高高翘起的两只杯耳，是这座奖杯的标志。','The high, sweeping handles give this trophy its unmistakable outline.'),
 Detail(Cam([-55.32,4.22,1.63],[-51.31,.21,1.22],78,.19,'club',1.15),13,'玻璃另一侧','Through the Glass','从餐桌旁望进通道，地上是队徽，尽头是通往球场的出口。','From the dining room, follow the floor crest to the bright tunnel exit.'),
 Detail(candidates()[13],22,'北端观众席','North End View','从球门背后的座位，沿球门线望向东看台。','Look across the goal line towards the East Stand from the north end.'),
 Detail(candidates()[19],17,'中线高处','Halfway Line View','东看台上层正对中线，可以看清两队替补席之间的球员通道。','From the upper tier, spot the tunnel between the two dugouts at halfway.'),
 Detail(candidates()[12],24,'月下南看台','Moon over Eastlands','在南看台的球门后，等一轮明月升到屋顶上方。','Look north from behind the south goal as the moon clears the roof.')
]
def thumbnails():
 thumb=D/'still'
 e=Engine(594,1056,2);ims=[]
 for j,s in enumerate(EXTRA):
  im=e.photo(s.cam,j*.43);i=44+j
  im.save(thumb/f'{i}.webp',quality=87,method=4)
  im.resize((176,312),Image.Resampling.LANCZOS).save(thumb/f'p{i}.webp',quality=80,method=4)
  ims.append((i,im))
 sheet(ims,D/'extra-check.jpg',5,160)

