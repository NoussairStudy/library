# Word audio: python wsynth.py dict.json out.txt [existing.txt]  (Piper fr_FR-siwis-medium; only missing words are synthesised)
import json, sys, io, wave, subprocess, base64, os
from piper import PiperVoice
V = PiperVoice.load("/tmp/ws/voices/fr_FR-siwis-medium.onnx")
d = json.load(open(sys.argv[1]))
forms = sorted(set(e[0] for e in d if not e[0].endswith("'")))
out = json.load(open(sys.argv[3])) if len(sys.argv) > 3 else {}
for n, t in enumerate([f for f in forms if f not in out]):
    buf = io.BytesIO()
    with wave.open(buf, "wb") as w: V.synthesize_wav(t, w)
    mp3 = subprocess.run(["ffmpeg","-loglevel","error","-i","pipe:0","-ac","1","-b:a","40k","-f","mp3","pipe:1"], input=buf.getvalue(), capture_output=True, check=True).stdout
    out[t] = base64.b64encode(mp3).decode()
json.dump(out, open(sys.argv[2], "w"), ensure_ascii=False, separators=(",",":"))
print(len(out), os.path.getsize(sys.argv[2]))
