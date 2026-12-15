# Display name on the locker, squad number, full name, Chinese short name
players=[
 ('Gomez',2,'Joe Gomez','乔·戈麦斯'),
 ('Jacquet',5,'Jérémy Jacquet','雅凯'),
 ('Kerkez',6,'Milos Kerkez','凯尔凯兹'),
 ('Frimpong',30,'Jeremie Frimpong','弗林蓬'),
 ('Gravenberch',38,'Ryan Gravenberch','赫拉芬贝赫'),
 ('Mac Allister',10,'Alexis Mac Allister','麦卡利斯特'),
 ('Virgil',4,'Virgil van Dijk','范戴克'),
 ('Wirtz',7,'Florian Wirtz','维尔茨'),
 ('Szoboszlai',8,'Dominik Szoboszlai','索博斯洛伊'),
 ('Isak',9,'Alexander Isak','伊萨克'),
 ('Gakpo',18,'Cody Gakpo','加克波'),
 ('Ekitike',22,'Hugo Ekitike','埃基蒂克'),
 ('Bradley',12,'Conor Bradley','布拉德利'),
 ('Endo',3,'Wataru Endo','远藤航'),
 ('B.Barcola',29,'Bradley Barcola','巴尔科拉'),
 ('Leoni',15,'Giovanni Leoni','莱奥尼')]
names=[p[:2] for p in players]
def kitview(j):
 if j<5:
  y=(j-2)*.969+.01
  p=[-1.684,y-.092,1.57];q=[-3.32,y,1.537]
 elif j<=10:
  x=(j-7.5)*.968
  p=[x-.11,1.488,1.565];q=[x,3.12,1.537]
 else:
  y=(13-j)*.969+.01
  p=[1.684,y+.105,1.57];q=[3.32,y,1.537]
 return p,q,69

