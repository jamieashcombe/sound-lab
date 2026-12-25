from array import array
import wave,glob,math
sr=48000
def load(pattern):
 with wave.open(glob.glob(pattern)[0]) as w:
  assert w.getsampwidth()==2 and w.getnchannels()==2 and w.getframerate()==sr
  return array('h',w.readframes(w.getnframes()))
def save(name,data):
 print(name,max(abs(x) for x in data))
 assert len(data)==24*96000 and max(abs(x) for x in data)<32768
 with wave.open('outputs/'+name+'.wav','wb') as w:
  w.setparams((2,2,sr,0,'NONE','not compressed'))
  w.writeframes(array('h',map(round,data)).tobytes())
def smooth(x):
 u=max(0,min(1,x));return u*u*(3-2*u)
dry=[0.]*2304000
def phrase(voice,start,end,dest,db):
 gain=10**(db/20)
 for i in range((end-start)*48):
  env=gain*smooth(i/1440)*smooth(((end-start)*48-1-i)/2160)
  for ch in (0,1):dry[96*dest+i*2+ch]=voice[start*96+i*2+ch]*env
b=load('work/cafe/music-2.7s*.wav')
g=load('work/cafe/music-2.3s*.wav')
phrase(b,48,910,18720,14.6)
phrase(b,1510,2390,19774,18.5)
phrase(g,47,800,20945,19.6)
phrase(g,1235,2060,21850,20.3)
save('Cafe-Dialogue',dry)
fx=load('cafe-fx.wav')
mix=list(fx)
for i in range(18*sr,24*sr):
 t=i/sr
 room=smooth((t-18.38)/.38)*smooth((23.06-t)/.52)
 clink=smooth((t-19.545)/.065)*smooth((19.8-t)/.085)
 bed=10**((-4.3*room-3*clink)/20)
 for c in (0,1):
  n=i*2+c
  pan=.065 if t<20.86 else -.065
  direct=dry[n]*(1+pan*(1-2*c))
  reflections=sum(dry[n-2*(d+ch*c)]*v for d,ch,v in [(874,251,.077),(1621,-173,.061),(2267,198,.045),(3053,-316,.033),(4251,398,.024),(5783,-154,.013)])
  mix[n]=fx[n]*bed+direct+reflections
save('Cafe-Dialogue-FX',mix)
