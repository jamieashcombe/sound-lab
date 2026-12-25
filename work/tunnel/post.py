from math import exp,sqrt,log10
from array import array
import wave
src='outputs/Neon-Drift.wav'
dest='outputs/Neon-Drift-Tunnel.wav'
with wave.open(src) as w:
    meta=w.getparams()
    sr=w.getframerate()
    a=array('h',w.readframes(w.getnframes()))
assert sr==48000 and meta.nchannels==2
out=list(a)
def curve(x):
    u=max(0,min(1,x))
    return u*u*(3-2*u)
# Balance the existing stereo recording with a smooth moving target,
# matching short-window power without replacing the two channels.
block=480
pow2=[[1+sum(x*x for x in a[j+c:j+block*2:2])/block for c in (0,1)] for j in range(0,6*sr*2,block*2)]
def avg(j,c):
    return sum(pow2[k][c]*exp(-.5*((k-j)/7)**2) for k in range(max(0,j-22),min(len(pow2),j+23)))
gains=[]
for j in range(556):
    t=j/100
    l,r=avg(j,0),avg(j,1)
    db=-14*(1-t/3) if t<3 else 13*min(1,(t-3)/2)
    ratio=10**(db/10)
    f=1-curve((t-5)/.55)
    gains.append([1+f*(sqrt((l+r)*v/((1+ratio)*p))-1) for v,p in ((1,l),(ratio,r))])
for i in range(555*block):
    j,k=divmod(i,block)
    for c in (0,1):
        out[i*2+c]*=gains[j][c]+(gains[j+1][c]-gains[j][c])*k/block
# Stereo tunnel reflections from the recording alone. Staggered wall delays
# feed a damped, orthogonally mixed feedback network for the diffuse tail.
n=3*sr
left=[0.]*n;right=[0.]*n
for chan,track in enumerate([left,right]):
    lo=sm=0.
    for i in range(n):
        x=a[(6*sr+i)*2+chan]
        lo+=.007*(x-lo)
        sm+=.50*(x-lo-sm)
        track[i]=sm
lengths=[1543,1789,2027,2357,2671,2999,3253,3709]
taps=[[0.]*m for m in lengths]
decay=[10**(-3*m/(sr*1.85)) for m in lengths]
z=[0.]*8
def at(x,i):return x[i] if i>=0 else 0.
for i in range(n):
    t=i/sr
    # Cross reflections bring the sound back from the opposite wall.
    erL=.43*at(right,i-895)+.34*at(left,i-1361)+.28*at(right,i-2129)+.20*at(left,i-3527)+.16*at(right,i-5371)
    erR=.39*at(right,i-593)+.37*at(left,i-1109)+.24*at(right,i-1861)+.20*at(left,i-2719)+.15*at(right,i-4591)
    l=left[i]+.35*erL
    r=right[i]+.35*erR
    feeds=[l,r,-r,l,r,-l,-l,-r]
    for j in range(8):
        z[j]+=.69*(taps[j][i%lengths[j]]-z[j])
    cross=.25*sum(z)
    for j in range(8):
        taps[j][i%lengths[j]]=.42*feeds[j]+(cross-z[j])*decay[j]
    lateL=(z[0]-z[1]+z[2]-z[3]+z[4]-z[5]+z[6]-z[7])*.355
    lateR=(z[0]+z[1]-z[2]-z[3]+z[4]+z[5]-z[6]-z[7])*.355
    mix=curve(t/.135)*curve((3-t)/.29)
    k=(6*sr+i)*2
    for c,reflections in enumerate((erL+lateL,erR+lateR)):
        out[k+c]=a[k+c]*(1-.13*mix)+mix*reflections
assert out[18*sr:]==list(a[18*sr:])
print('peak dBFS',20*log10(max(map(abs,out))/32768))
assert max(map(abs,out))<32767
with wave.open(dest,'wb') as w:
    w.setparams(meta)
    w.writeframes(array('h',map(round,out)).tobytes())
