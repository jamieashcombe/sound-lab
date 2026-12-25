"""Recalculate 48 frequency bands at 30 fps from the seven music files."""
from pathlib import Path
import json
import numpy as np
from mix import wav
root = Path(__file__).resolve().parents[1]
result = {}
frequencies = np.fft.rfftfreq(4096, 1/48000)
edges = np.geomspace(45,12800,49)
for name in ['keys','violin','guitar','guzheng','erhu','east','jazz']:
    sound = wav(root/'audio'/(name+'.wav')).mean(axis=1)
    padded = np.pad(sound,2048)
    fft = np.array([abs(np.fft.rfft(padded[n:n+4096]*np.hanning(4096))) for n in range(0,len(sound),1600)])
    bands = []
    for left,right in zip(edges,edges[1:]):
        mask = (frequencies>=left) & (frequencies<right)
        bands.append(fft[:,mask].max(axis=1) if mask.any() else fft[:,np.argmin(abs(frequencies-left))])
    v = np.array(bands).T
    v = np.clip(1+20*np.log10(v/v.max()+1e-7)/55,0,1)
    for i in range(1,len(v)):
        v[i] = np.maximum(v[i],v[i-1]*.88)
    result[name] = v.round(3).tolist()
(root/'outputs').mkdir(exist_ok=True)
(root/'outputs/spectra.js').write_text('const spectra = '+json.dumps(result,separators=(',',':'))+';\n')
