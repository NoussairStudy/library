"""python3 build.py -> snippet-built.php (inlines CSS, strings, items and test.js into the snippet)."""
import json, os
from items import BANDS, ITEMS
d = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(d, f), encoding="utf-8").read()
items = {b: [{k: v for k, v in it.items() if k != "a" or it["t"] != "listen"} for it in ITEMS[b]] for b in BANDS}
js = rd("ui-strings.js") + "\nvar LT_ITEMS=" + json.dumps(items, ensure_ascii=False) + ";\n" + rd("test.js")
php = rd("snippet.php").replace("<?php", "", 1)
def nd(s):  # PHP nowdoc constant
    assert "\nLSLT_END" not in s
    return "<<<'LSLT_END'\n" + s + "\nLSLT_END"
out = "const LS_LT_MODAL_CSS = " + nd(rd("modal.css").strip()) + ";\nconst LS_LT_MODAL_JS = " + nd(rd("modal.js")) + ";\nconst LS_LT_CSS = " + nd(rd("test.css").strip()) + ";\nconst LS_LT_JS = " + nd(js) + ";\n" + php
open(os.path.join(d, "snippet-built.php"), "w", encoding="utf-8").write(out.lstrip())
print(len(out), "bytes")
