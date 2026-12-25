"""Re-run the audio edits in a disposable working directory. No network or API."""
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import numpy as np
from work.mix import wav, blank, fade, add, lev, write, peak

root = Path(__file__).resolve().parent
sounds = root / 'audio'
out = root / 'outputs'
out.mkdir(exist_ok=True)

def audio(name):
    return wav(sounds / (name + '.wav'))

def save(name, samples):
    write(out / (name + '.wav'), samples)

def compare(name):
    diff = np.abs(wav(out / (name + '.wav')) - audio(name))
    delta = round(float(diff.max()) * 32768)
    print(f'{name}: max difference {delta} PCM steps')
    if delta > 3:
        raise ValueError(f'{name}: check sample rate, sources and FFmpeg version')

def remake():
    # Zero-based stereo frame index. A 21.5 ms trim and a short tail.
    raw = wav(root / 'work/game/coin-source.wav').astype('float64')
    s = np.arange(23520)
    envelope = np.minimum(1, s / 12) * (.5 + .5 * np.cos(np.pi * np.maximum(0, (s-14400)/9120)))
    clip = blank(1)
    clip[:len(s)] = raw[1032:1032+len(s)] * envelope[:,None] * (32768/32767) * 10**(-3/20) / np.abs(raw).max()
    save('coin', clip)

    with tempfile.TemporaryDirectory() as tmp:
        folder = Path(tmp)
        shutil.copytree(root / 'work', folder / 'work')
        assets = folder / 'outputs'
        for name in ('Arena','Arena-v2'):
            (assets / name).mkdir(parents=True)
        def run(script):
            subprocess.run([sys.executable, 'work/' + script], cwd=folder, check=True)

        run('game/edit.py')
        run('arena/master.py')
        run('arena-v2/edit.py')
        run('race/mix.py')
        run('tunnel/post.py')
        for source, target in [('Robot-Run','run'),('Rain-Thunder','rain')]:
            shutil.copyfile(assets / (source + '.wav'), out / (target + '.wav'))
        coin = lev(wav(out / 'coin.wav'), -24, .7)
        x = lev(wav(out / 'run.wav'), -23, .61)
        for time in (1.5,3.5,5.5):
            add(x, coin, time)
        y = x + lev(wav(out / 'rain.wav'), -27, .37)
        z = y + lev(audio('score'), -25, .34)
        gain = .84 / max(abs(u).max() for u in (x,y,z))
        for i, u in enumerate((x,y,z),1):
            save(f'play{i}', fade(u*gain,.004,.04))
        for i, fx in enumerate(['Fireball','Ice','Lightning','Shockwave']):
            variants = [wav(assets / 'Arena' / (fx+'.wav'))]
            if i != 3:
                variants.append(wav(assets / 'Arena-v2' / (fx+'-v2.wav')))
            gain = min(.88 / max(abs(u).max() for u in variants), .098/np.mean(variants[0]**2)**.5)
            for prefix, track in zip(['cast','mod'], variants):
                save(prefix+str(i),fade(track*gain,.004,.04))
        for i, track in enumerate(['Neon-Drift','Neon-Drift-Tunnel']):
            save(f'drive{i}', fade(lev(wav(assets / (track+'.wav')), -22), .004, .04))
        room = fade(lev(audio('room'),-30),.18,.48)
        for track,time,db in [('espresso',2,-21),('milk',13,-23)]:
            add(room, fade(lev(audio(track),db),.08,.25), time)
        save('cafeFX',peak(room))
        shutil.copyfile(out / 'cafeFX.wav', folder / 'cafe-fx.wav')
        run('cafe/dialog.py')
        for source, target in [('Cafe-Dialogue','dialogue'),('Cafe-Dialogue-FX','cafeVoice')]:
            shutil.copyfile(assets / (source+'.wav'), out / (target+'.wav'))
    save('voice', fade(wav(out / 'cafeVoice.wav')[17*48000:], .08, .08))
    save('fx-clean', fade(wav(out / 'cafeFX.wav')[:20*48000], .03, .28))
    for name in 'coin run rain play1 play2 play3 cast0 cast1 cast2 cast3 mod0 mod1 mod2 drive0 drive1 cafeFX dialogue cafeVoice voice fx-clean'.split():
        compare(name)

if __name__ == '__main__':
    remake()
