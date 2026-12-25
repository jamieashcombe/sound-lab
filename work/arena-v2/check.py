from array import array
import subprocess,sys,math,wave
def rms(a):
 return round(10*math.log10(max(0.001,sum(float(x)**2 for x in a)/len(a))/32768**2),1)
def filtered(path,effect):
 return array('f',subprocess.check_output(['ffmpeg','-v','error','-i',path,'-af',effect,'-f','f32le','-']))
def pcm(path,effect):
 return array('f',(v*32768 for v in filtered(path,effect)))
if __name__=='__main__':
 for path in sys.argv[1:]:
  print(path)
  if 'Fire' in path:
   for eff in ['anull','lowpass=f=100:p=2,lowpass=f=100:p=2','highpass=f=1000']:
    a=pcm(path,eff)
    print(eff, rms(a[96000:]),max(map(abs,a)),[rms(a[j:j+19200]) for j in range(96000,288000,19200)])
  else:
   for eff in ['lowpass=f=175:p=2,lowpass=f=175:p=2','highpass=f=2000:p=2']:
    a=pcm(path,eff)
    print(eff)
    for u in range(900,2700,300):
     print(u,[rms(a[i:i+1920]) for i in range(96*u,96*(u+300),1920)])
