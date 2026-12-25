from check import *
def src(name):return 'outputs/Arena/'+name+'.wav'
def read(name):
 with wave.open(src(name)) as w:
  return array('h',w.readframes(w.getnframes()))
def write(name,out):
 assert len(out)==288000
 peak=max(map(abs,out));print(name,20*math.log10(peak/32768))
 assert peak<32767
 with wave.open('outputs/Arena-v2/'+name+'-v2.wav','wb') as w:
  w.setparams((2,2,48000,0,'NONE','not compressed'))
  w.writeframes(array('h',map(round,out)).tobytes())
def ramp(x):return 0 if x<=0 else 1 if x>=1 else x*x*(3-2*x)
# Add a phase-aligned bass band to the explosion, retaining the flight.
a=read('Fireball')
band=pcm(src('Fireball'),'highpass=f=23:p=2,lowpass=f=145:p=2,areverse,highpass=f=23:p=2,lowpass=f=145:p=2,areverse')
out=list(a)
for j in range(96000,len(a)):
 t=j/96000
 gain=ramp((t-1)/.012)*(1.03-.35*ramp((t-1.3)/1.3))*ramp((3-t)/.06)
 s=a[j]+band[j]*gain
 if abs(s)>22200:s=math.copysign(22200+5300*math.tanh((abs(s)-22200)/5300),s)
 out[j]=s
write('Fireball',out)
# Reuse the sparse individual shards with varied levels, playback speed and stereo placement.
def place(samples,out,start,origin,length,rate,level,pan,attack,release):
 for j in range(length*48):
  x=origin*48+j*rate
  k=int(x)
  if k+1>=len(samples)//2:break
  f=x-k
  env=level*ramp(j/(attack*48))*ramp((length*48-j-1)/(release*48))
  for c in (0,1):
   s=samples[k*2+c]*(1-f)+samples[k*2+c+2]*f
   out[96*start+2*j+c]+=env*s*(1+pan*(2*c-1))
a=read('Ice')
out=list(a)
for item in [(1690,2212,85,.83,2.1,-.41),(1838,2155,78,.96,2.7,.48),(2010,1887,106,.79,1.67,-.20),(2120,2403,80,1.08,4.9,.38),(2319,2156,72,.76,2.18,.32),(2398,2215,51,1.05,1.15,-.33),(2562,2040,84,.88,1.59,-.56),(2751,2498,83,.8,2.9,.24),(2847,2405,83,.97,1.43,.42)]:
 place(a,out,*item,4,22)
write('Ice',out)
# Preserve the electrical crack and move its original low rumble to 1.350.
a=read('Lightning')
out=[x*ramp((1695-j/96)/310) for j,x in enumerate(a)]
tail=pcm(src('Lightning'),'bass=g=4:f=220:w=0.8,lowpass=f=2900')
place(tail,out,1350,1780,1635,.565,3.2,0,4,210)
write('Lightning',out)
