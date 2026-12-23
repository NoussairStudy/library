"""Synthesize lesson audio with Piper. Usage: python3 synth.py texts.json out.json
Female voice: fr_FR-siwis-medium (CC BY 4.0). Male voice: fr_FR-upmc-medium speaker pierre (CC BY-SA 4.0)."""
import json, sys, io, wave, subprocess, base64, os
from piper import PiperVoice
from piper.config import SynthesisConfig
VD = os.environ.get("VOICES", "/tmp/voices")
F = PiperVoice.load(f"{VD}/fr_FR-siwis-medium.onnx")
M = PiperVoice.load(f"{VD}/fr_FR-upmc-medium.onnx")
items = json.load(open(sys.argv[1]))
out = {}
for n, it in enumerate(items):
    text = it["t"]; say = text.replace("…", "").replace("___", "").strip()
    v, cfg = (M, SynthesisConfig(speaker_id=1)) if it["v"] == "m" else (F, SynthesisConfig())
    buf = io.BytesIO()
    with wave.open(buf, "wb") as w:
        v.synthesize_wav(say, w, syn_config=cfg)
    mp3 = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", "pipe:0", "-ac", "1", "-b:a", "48k", "-f", "mp3", "pipe:1"], input=buf.getvalue(), capture_output=True, check=True).stdout
    out[text] = base64.b64encode(mp3).decode()
    if n % 50 == 0: print(n, file=sys.stderr)
json.dump(out, open(sys.argv[2], "w"), ensure_ascii=False)
print(len(out), os.path.getsize(sys.argv[2]))
