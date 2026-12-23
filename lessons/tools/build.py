"""Build a lesson page. Usage: python3 build.py content.js audio.json out_base
Writes out_base.html (audio loaded from LS_AUDIO_URL on WordPress) and out_base-standalone.html (audio embedded)."""
import sys, json, re, os
here = os.path.dirname(os.path.abspath(__file__)); src = os.path.join(here, "..", "src")
content = open(sys.argv[1]).read()
title = re.search(r'title: "([^"]+)"', content).group(1); num = re.search(r'number: (\d+)', content).group(1)
head = open(os.path.join(src, "shell-head-2.html")).read().replace("__TITLE__", f"Leçon {num} : {title} · LinguaSolo")
engine = open(os.path.join(src, "engine2.html")).read()
page = head + "<script>\n" + content + "\n</script>\n" + engine
open(sys.argv[3] + ".html", "w").write(page)
audio = json.load(open(sys.argv[2]))
alone = head + "<script>\n" + content + "\n</script>\n<script>var LESSON_AUDIO=" + json.dumps(audio) + ";</script>\n" + engine
open(sys.argv[3] + "-standalone.html", "w").write(alone)
print(len(page), len(alone))
