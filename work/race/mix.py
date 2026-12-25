from levels import *
import glob
def file(pattern):return get(glob.glob(pattern)[0])
car=file("work/race/music-12s*.wav")
skid=file("work/race/music-3.8s*.wav")
wet=file("work/race/music-4.5s*.wav")
rain=file("work/game/music-8s-738*.wav")
mix=[0.]*(96000*12)
def add(clip,start,offset,points,rate=1,width=1,flip=False):
 for (t1,g1,p1),(t2,g2,p2) in zip(points,points[1:]):
  for i in range(48*t1,48*t2):
   s=offset*48+(i-start*48)*rate
   if s<0 or s>=len(clip)//2-1: continue
   frac=s-int(s); j=2*int(s)
   k=(i-48*t1)/(48*(t2-t1))
   k=k*k*(3-2*k)
   gain=g1+k*(g2-g1); pan=p1+k*(p2-p1)
   l=clip[j]+frac*(clip[j+2]-clip[j]);r=clip[j+1]+frac*(clip[j+3]-clip[j+1])
   mid=(l+r)*.5;side=(l-r)*.5*width
   if flip:side=-side
   mix[2*i]+=(mid+side)*gain*(1-pan)
   mix[2*i+1]+=(mid-side)*gain*(1+pan)
# Pan the original approach through center at the pitch drop.
add(car,0,600,[(0,0,0),(120,2.1,0),(1650,1.8,0),(2460,1.15,0),(2750,.92,-.12),(3000,1.16,0),(3290,.85,.15),(3620,1.05,.12),(4030,1.48,.05),(4570,2.9,.04),(5380,4.1,0),(5900,5.3,0),(6540,4.7,0),(6710,2.65,.1),(7080,4,.1),(7790,4.7,.07),(8340,4,.05),(9450,2.65,.03),(10450,1.8,.04),(11390,0,0)])
# Keep rubber and spray to the right after the pass.
add(skid,3260,0,[(3260,0,.28),(3470,.41,.32),(3920,.52,.4),(4670,.43,.44),(5550,.27,.39),(6330,.23,.3),(6820,.13,.32),(7150,0,.32)],rate=.92,width=.17)
add(wet,2640,0,[(2640,0,-.47),(2990,2.7,-.42),(3220,2.35,.02),(3780,1.55,.09),(4390,1.22,0),(5400,0,0)])
add(wet,4410,0,[(4410,0,.14),(4880,2.28,.08),(5530,1.46,.15),(6230,1.27,.03),(7780,0,.05)],rate=.83,width=.83)
add(rain,0,160,[(0,0,0),(95,1.52,0),(2500,1.14,0),(5520,1.04,0),(7250,0,0)])
add(rain,5520,600,[(5520,0,0),(7250,1.25,0),(10900,1.3,0),(11600,1.04,0),(12000,0,0)],flip=True)
g=32768*10**(-2.6/20)/max(map(abs,mix))
print('gain dB',20*math.log10(g))
with wave.open('outputs/Neon-Drift.wav','wb') as w:
 w.setparams((2,2,48000,0,'NONE','not compressed'))
 w.writeframes(array.array('h',(round(x*g) for x in mix)).tobytes())
info('outputs/Neon-Drift.wav')
