# Rebuild design/snippet.php from design/site.css (run: python3 design/build.py)
import os
d=os.path.dirname(os.path.abspath(__file__))
css=open(os.path.join(d,'site.css')).read().replace('\\','\\\\').replace("'","\\'")
code=("add_action('wp_head', function () {\n"
"  echo '<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\"><link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>';\n"
"  echo '<link rel=\"stylesheet\" href=\"https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap\">';\n"
"  echo '<style id=\"ls-design\">' . '"+css+"' . '</style>';\n"
"}, 99);\n")
open(os.path.join(d,'snippet.php'),'w').write(code)
