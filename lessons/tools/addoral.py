"""Insert speaking-alone blocks and warm-up stages into lesson content files (text insertion, keeps the rest as is)."""
import json, re, sys
J = lambda o: json.dumps(o, ensure_ascii=False)
def blk(d): return "{ " + ", ".join(f"{k}: {J(v)}" for k, v in d.items()) + " }"
def stage_span(s, sid):
    m = re.search(r'\n  \{\n    id: "%s",' % re.escape(sid), s); assert m, sid
    end = s.index("\n    ]\n  }", m.end()); return m.start(), end
def add_end(s, sid, b):
    st, end = stage_span(s, sid); return s[:end] + ",\n      " + blk(b) + s[end:]
def add_before_rec(s, sid, b):
    st, end = stage_span(s, sid); i = s.index('{ t: "recorder", key: "main" }', st); assert i < end
    return s[:i] + blk(b) + ",\n      " + s[i:]
def add_stage_before(s, sid, text):
    st, _ = stage_span(s, sid); return s[:st] + "\n" + text.rstrip() + "," + s[st:]
def cue(kid, title, pairs, intro=None):
    d = {"t": "oral", "kid": kid, "mode": "cue", "title": title}
    if intro: d["intro"] = intro
    d["items"] = [{"cue": c, "fr": f} for c, f in pairs]; return d
def rep(kid, title, pairs): return {"t": "oral", "kid": kid, "mode": "repeat", "title": title, "items": [{"fr": f, "en": e} for f, e in pairs]}
def shadow(kid, line): return {"t": "oral", "kid": kid, "mode": "shadow", "title": "Écho et shadowing sur le dialogue", "line": line}
def talk(kid, title, prompt, check, model, rounds=(60, 45, 30), useBuilder=True):
    return {"t": "oral", "kid": kid, "mode": "talk", "title": title, "prompt": prompt, "rounds": list(rounds), "check": check, "model": model, "useBuilder": useBuilder}
