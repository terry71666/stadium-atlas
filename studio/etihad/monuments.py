"""The west plaza trees are instances. The metalwork is assembled by cast2."""
from craft import *
from outside import GROUND
PLACES={0:(126.,-49.,-.17),1:(126.,49.,.17),2:(135.,0.,0),3:(-132.,0.,pi)}
def build():
 x,y,theta=PLACES[3]
 use('bronzes')
 with at((x,y,GROUND+.028),theta+pi/2):
  for side in (-1,1):
   for i in range(11):put('_tree',[side*6.42,-5+1.04*i,.305],i*.71,2.27,c='abb093')
   for i in [-3.4,3.4]:put('_tree',[side*8.36,i,.6],i*.43,4.2,c='bcc28c')
