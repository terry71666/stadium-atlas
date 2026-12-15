"""Use the flattened production atlas. No shirt or reference photographs required."""
from pathlib import Path
from roster import names
import json, cv2
S = 6144
tex = json.loads(Path('atlas.json').read_text(encoding='utf-8'))
atlas = Image.open('atlas.png').convert('RGBA')
assert atlas.size == (S, S)
def decal_region(key):
 x,y,u,v = tex[key]
 return atlas.crop((x-1, y-1, u+1, v+1))
bars=decal_region('adidas')

def ironbird():
 birdfile=Image.open('gate-outline.png').convert('RGBA')
 silhouette=birdfile.getchannel('A').crop((0,0,642,901))
 return silhouette.crop(silhouette.getbbox())
