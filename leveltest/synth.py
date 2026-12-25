"""Make the listening audio: python3 synth.py MODELDIR out.json  (Piper voices, CC-BY 4.0 siwis / CC-BY-SA 4.0 upmc)."""
import sys, json, base64, subprocess, tempfile, os
from items import BANDS, ITEMS
md, out = sys.argv[1], sys.argv[2]
VOICE = {"F": ("fr_FR-siwis-medium.onnx", None), "M": ("fr_FR-upmc-medium.onnx", "1")}
res = {}
with tempfile.TemporaryDirectory() as td:
    for b in BANDS:
        for i, it in enumerate(ITEMS[b]):
            if it["t"] != "listen": continue
            parts = []
            for j, (v, txt) in enumerate(it["a"]):
                m, spk = VOICE[v]; w = f"{td}/{b}{i}_{j}.wav"
                cmd = ["piper", "-m", f"{md}/{m}", "-f", w, "--length_scale", "1.08" if b in ("A1", "A2") else "1.0"]
                if spk: cmd += ["-s", spk]
                subprocess.run(cmd, input=txt.encode(), check=True, capture_output=True)
                parts.append(w)
            lst = f"{td}/l.txt"
            sil = f"{td}/sil.wav"
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=22050:cl=mono", "-t", "0.6", sil], check=True)
            with open(lst, "w") as f:
                for k, p in enumerate(parts):
                    if k: f.write(f"file '{sil}'\n")
                    f.write(f"file '{p}'\n")
            mp3 = f"{td}/{b}{i}.mp3"
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-ar", "22050", "-ac", "1", "-b:a", "40k", mp3], check=True)
            res[f"{b}-{i}"] = "data:audio/mpeg;base64," + base64.b64encode(open(mp3, "rb").read()).decode()
# text lines "key base64", so WordPress accepts it as a .txt upload (a JSON body is refused)
open(out, "w").write("LinguaSolo level test audio v1\n" + "".join(f"{k} {v.split(',', 1)[1]}\n" for k, v in res.items()))
print(len(res), "clips", os.path.getsize(out), "bytes")
