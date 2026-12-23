"""Assemble the Code Snippets PHP (word tools) from snippet.php + ls-words.js."""
import os
h = os.path.dirname(os.path.abspath(__file__))
js = open(os.path.join(h, "ls-words.js")).read()
assert "</script" not in js.lower() and "\nLSJS" not in js
php = open(os.path.join(h, "snippet.php")).read()
php = php.replace("echo '<script id=\"ls-wt\">' . \"\\n\" . '__LS_WORDS_JS__' . \"\\n</script>\\n\";",
  "echo \"<script id=\\\"ls-wt\\\">\\n\";\n\techo <<<'LSJS'\n" + js + "\nLSJS;\n\techo \"\\n</script>\\n\";")
assert "__LS_WORDS_JS__" not in php
open(os.path.join(h, "snippet-built.php"), "w").write(php)
print(len(php))
