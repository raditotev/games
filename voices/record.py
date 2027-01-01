"""Step 2: record the lines in lines.json as small mp3 files in each game's voice/ folder. Existing files are kept.
Bulgarian: bgmtts3 (MIT), voice woman3.   uv pip install <bgmtts3 wheel from huggingface.co/monydochev/bgmtts3>
English:   Kokoro-82M (Apache 2.0), voice af_bella.   uv pip install 'kokoro>=0.9' 'torch==2.7.*' pip
python record.py bg|en [part parts]"""
import json, pathlib, re, sys
import numpy as np, soundfile as sf
here = pathlib.Path(__file__).parent; root = here.parent.parent
lang, part, parts = sys.argv[1], int((sys.argv + [0, 1])[2]), int((sys.argv + [0, 1])[3]) if len(sys.argv) > 3 else 1
lines = json.loads((here / 'lines.json').read_text())
jobs = {}
for d, g in lines.items():
    for h, text in g[lang]: jobs.setdefault((h, text), []).append(root / d / 'voice' / f'{h}.mp3')

# + goes before the stressed vowel, where the model's own guess is wrong
STRESS = [(r'\bнамери буквата', 'намер+и буквата'), (r'\bнамери пътя', 'нам+ери пътя'), (r'\bсложи\b', 'слож+и'), (r'\bчаса\b', 'час+а'), (r'\bкрава\b', 'кр+ава'), (r'\bоко\b', '+око'),
          (r'\bпоправи\b', 'поправ+и'), (r'\bдобави\b', 'добав+и'), (r'\bсвири\b', 'свир+и'), (r'да се повтори\b', 'да се повт+ори')]
# letter names, so Kokoro reads the letter and not a word that sounds like it
NAMES = dict(zip('ay,bee,see,dee,ee,eff,gee,aitch,eye,jay,kay,ell,em,en,oh,pee,cue,are,ess,tee,you,vee,double you,ex,why,zed'.split(','), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'))
# very short words that came out unclear: what to say instead, and how fast. These are recorded again on every run.
CLEARER = {'гъба': ('Гъба!', .95), 'гъба!': ('Гъба!', .95), 'дъга!': ('Дъга.', .95), 'лале': ('Лале!', .8), 'коза!': ('Коза!', .8), 'пица!': ('Пица.', .95), 'око!': ('+Око.', .95),
           'eight': ('Eight.', .95), 'eff': ('F!', .95), 'eye': ('I.', .95), 'fox!': ("It's a fox!", .92), 'fish!': ("It's a fish!", .92), 'cake!': ("It's a cake!", .92)}
def fix(t):
    if lang == 'bg':
        for a, b in STRESS: t = re.sub(a, lambda m: b[0].upper() + b[1:] if m[0][0].isupper() and b[0] != '+' else b, t, flags=re.I)
        return t
    m = re.fullmatch(r'(Find the letter |That is |We need |)(.+?)(\.?)', t)
    if m and m[2] in NAMES: return m[1] + ('zed' if m[2] == 'zed' else NAMES[m[2]]) + '.'
    return t
if lang == 'bg':
    from bgmtts3 import TTS
    tts = TTS(); say = lambda t, speed=.95, melody=1.25: tts.synth(t, voice='woman3', speed=speed, melody=melody)
else:
    from kokoro import KPipeline
    tts = KPipeline(lang_code='a', repo_id='hexgrad/Kokoro-82M'); say = lambda t, speed=.92, melody=1: np.concatenate([np.asarray(a) for _, _, a in tts(t, voice='af_bella', speed=speed)])
def tidy(y):
    """Cut the silence at both ends and bring every clip to the same loudness."""
    f = 240; e = np.sqrt(np.mean(y[:len(y) // f * f].reshape(-1, f) ** 2, axis=1)); loud = np.where(e > e.max() * .008)[0]
    y = y[max(0, loud[0] * f - 1700):min(len(y), (loud[-1] + 1) * f + 2600)].copy()
    n = min(480, len(y)); y[:n // 4] *= np.linspace(0, 1, n // 4); y[-n:] *= np.linspace(1, 0, n)
    e = np.sqrt(np.mean(y[:len(y) // f * f].reshape(-1, f) ** 2, axis=1)); y *= .13 / np.sqrt(np.mean(e[e > e.max() * .15] ** 2))
    return np.tanh(y * 1.02) if np.abs(y).max() > .95 else y
for (h, text), paths in sorted(jobs.items())[part::parts]:
    todo = [p for p in paths if text in CLEARER or not p.exists()]
    if not todo: continue
    y = tidy(np.asarray(say(*CLEARER[text], 1.1) if text in CLEARER else say(fix(text)), dtype=np.float32))
    for p in todo:
        p.parent.mkdir(exist_ok=True); sf.write(p, y, 24000, format='MP3', subtype='MPEG_LAYER_III', compression_level=.75)
