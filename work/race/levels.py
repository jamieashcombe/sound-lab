import sys,math,wave,array
def get(f):
 with wave.open(f) as w:
  assert w.getnchannels()==2 and w.getframerate()==48000 and w.getsampwidth()==2
  return array.array('h',w.readframes(w.getnframes()))
def level(a):
 return round(10*math.log10(max(1,sum(x*x for x in a)/len(a))/32768**2))
def info(f,step=100):
 a=get(f);print(f,len(a)/96000, 'peak',round(20*math.log10(max(map(abs,a))/32768),2),'rms',level(a))
 for i in range(0,len(a),step*960):
  vals=[]
  for j in range(i,min(len(a),i+step*960),step*96):
   b=a[j:j+step*96];l=level(b[::2]);r=level(b[1::2])
   vals.append('%3d/%+3d'%(level(b),r-l))
  print(i/96000,' '.join(vals))
if __name__=='__main__':
 for f in sys.argv[1:]:info(f)
