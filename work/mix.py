from pathlib import Path as P
import numpy as np,subprocess as sp,wave
a=P(__file__).resolve().parents[1]/'audio';hz=48000
def wav(path):
 return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',str(path),'-ar','48000','-ac','2','-f','f32le','-']),'<f4').reshape(-1,2).copy()
def get(f):return wav(a/(f+'.wav'))
def blank(s):return np.zeros((round(s*hz),2),np.float32)
def write(p,x):
 with wave.open(str(p),'wb') as w:w.setparams((2,2,hz,0,'NONE',''));w.writeframes((np.clip(x,-1,1)*32767).round().astype('<i2').tobytes())
def lev(x,db=-23,cap=.86):
 return x*min(cap/(abs(x).max()+1e-8),10**(db/20)/(np.mean(x*x)**.5+1e-9))
def fade(x,attack=.012,tail=.045):
 y=x.copy();m=min(len(y),int(attack*hz));n=min(len(y),int(tail*hz));y[:m]*=np.linspace(0,1,m)[:,None]
 if n:y[-n:]*=np.linspace(1,0,n)[:,None]
 return y
def add(x,y,t=0):
 k=int(t*hz);l=min(len(y),len(x)-k);x[k:k+l]+=y[:l]
def peak(x,p=.85):return x*(p/(abs(x).max()+1e-8))
