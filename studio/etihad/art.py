from craft import *

# Roster as modelled for this edition. Number, shirt print, CN, English
KITS=[
 (21,'AÏT-NOURI','艾特-努里','Rayan Aït-Nouri'),(24,'GVARDIOL','格瓦迪奥尔','Joško Gvardiol'),
 (6,'GUÉHI','格伊','Marc Guéhi'),(45,'KHUSANOV','胡桑诺夫','Abdukodir Khusanov'),
 (3,'RÚBEN','鲁本·迪亚斯','Rúben Dias'),(5,'ANDERSON','埃利奥特·安德森','Elliot Anderson'),
 (17,'ENZO','恩佐·费尔南德斯','Enzo Fernández'),(10,'CHERKI','谢尔基','Rayan Cherki'),
 (47,'FODEN','福登','Phil Foden'),(9,'HAALAND','哈兰德','Erling Haaland'),
 (11,'DOKU','多库','Jérémy Doku'),(42,'SEMENYO','塞梅尼奥','Antoine Semenyo'),
 (7,'NDIAYE','恩迪亚耶','Iliman Ndiaye'),(33,"O'REILLY",'奥赖利',"Nico O’Reilly"),
 (82,'LEWIS','里科·刘易斯','Rico Lewis'),(27,'MATHEUS N.','马特乌斯·努内斯','Matheus Nunes'),
 (8,'KOVAČIĆ','科瓦契奇','Mateo Kovačić'),(32,'BOUADDI','布阿迪','Ayyoub Bouaddi')]

def prepare():
 # Emblems and shirts arrive already laid out in the supplied atlas.
 # Keep UVs stable as the surrounding geometry changes.
 atlas.can=Image.open(ROOT/'atlas.png').convert('RGBA')
 atlas.rect=json.loads((ROOT/'atlas.json').read_text(encoding='utf-8'))
 atlas.sky[:]=round(max(y+h for x,y,w,h in atlas.rect.values())*AT)+320
