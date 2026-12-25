import array,glob,wave,math,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
def blank():return [0.]*288000
def layer(tag,shift,points,rate=1,swap=False):
 with wave.open(glob.glob('music-*'+tag+'*wav')[0]) as w:
  src=array.array('h',w.readframes(w.getnframes()))
 for (a,g),(b,h) in zip(points,points[1:]):
  for i in range(a*48,b*48):
   pos=(i-shift*48)*rate
   if pos<0 or pos>=len(src)//2-1:continue
   j=int(pos);f=pos-j
   gain=g+(h-g)*(i-a*48)/((b-a)*48)
   for c in (0,1):
    p=j*2+(1-c if swap else c)
    buf[2*i+c]+=((1-f)*src[p]+f*src[p+2])*gain
def save(name,peak):
 g=32768*10**(peak/20)/max(map(abs,buf))
 with wave.open('../../outputs/Arena/'+name+'.wav','wb') as w:
  w.setparams((2,2,48000,0,'NONE','not compressed'));w.writeframes(array.array('h',(round(x*g) for x in buf)).tobytes())
buf=blank()
layer('5b09',-80,[(0,0),(25,1.6),(650,1.45),(940,.8),(1030,0)],.68)
layer('cc3d',850,[(850,0),(968,.3),(998,.33),(1003,1),(2530,1),(2770,.65),(2998,0)])
save('Fireball',-3)
buf=blank()
layer('0f1e',-89,[(0,0),(35,1.27),(605,1.18),(690,.69),(912,.68),(927,.48),(936,.48),(964,.74),(999,.75),(1002,1),(1700,1.14),(2730,1.14),(2900,0)])
save('Ice',-2.6)
buf=blank()
layer('25529',35,[(35,0),(150,2),(830,2),(890,1),(930,.48),(991,.47),(1000,1),(1320,1),(1510,1.55),(2520,1.55),(2830,0)])
save('Lightning',-5.2)
buf=blank()
layer('a858',-96,[(0,0),(42,.72),(787,.59),(975,.52),(1000,.43),(1070,.8),(1430,.77),(2400,.76),(2850,0)])
layer('c016',838,[(977,0),(998,.95),(1030,.95),(1170,.66),(1360,0)])
save('Shockwave',-3)
