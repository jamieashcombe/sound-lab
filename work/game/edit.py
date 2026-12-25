from array import array
import wave,glob,math
def read(tag):
 with wave.open(glob.glob('work/game/music-'+tag+'*.wav')[0]) as w:
  assert (w.getnchannels(), w.getframerate(), w.getsampwidth())==(2,48000,2)
  return array('h',w.readframes(w.getnframes()))
def save(name,buf):
 print(name,20*math.log10(max(map(abs,buf))/32768))
 assert len(buf)==768000 and max(map(abs,buf))<32767
 with wave.open('outputs/'+name+'.wav','wb') as w:
  w.setparams((2,2,48000,0,'NONE','not compressed'));w.writeframes(array('h',map(round,buf)).tobytes())
def place(src,ms,offset,length,gain,fadein,fadeout,speed=1,pan=0):
 n=min(round(length*48),384000-ms*48)
 g=10**(gain/20)
 for i in range(n):
  p=offset*48+i*speed
  j=int(p)*2
  a=p-int(p)
  vol=g*min(1,i/(fadein*48),(n-1-i)/(fadeout*48))
  for c in range(2):
   v=src[j+c]*(1-a)+src[min(len(src)-2,j+2)+c]*a
   buf[ms*96+2*i+c]+=v*vol*(1+pan*(2*c-1))
buf=[0.]*768000
foot=read('8s-b');hit=read('1.2s')
steps=[(0,156),(157,164),(325,166),(494,160),(655,164),(821,168)]
for start,seq in [(0,[0,1,2,3,4]),(2000,[5,2,1,4,3]),(4000,[2,5,4,1,0]),(6000,[3,4,1,2,5,0,3,2,1,4])]:
 for i,s in enumerate(seq):
  left,length=steps[s]
  rate=[.93,.89,.92,.90,.88][(i+start//2000)%5]
  place(foot,start+i*200+[0,-3,2,-5,1][i%5],left,length/rate,8.1 if s else 10.3,3,22,rate,.085*(-1)**i)
for j,s in enumerate([1000,3000,5000]):
 place(foot,s,[4029,6201,4029][j],[674,730,686][j],[2.8,2.3,2.7][j],.8,45,[1,1.015,.96][j],[-.035,.04,0][j])
 place(hit,s+800,83,417,-2.2,0.6,65,[1,.96,1.03][j],[-.025,.03,0][j])
save('Robot-Run',buf)
buf=[0.]*768000
rain=read('8s-7'); low=read('4s')
place(rain,0,35,8000,16,6,12,.991)
place(low,4000,471,3950,13.5,15,520,.883)
save('Rain-Thunder',buf)
