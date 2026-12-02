# Builds the single-file prototype (no dependencies).
# v3 (current) is built from src3/ — a replica of the live PMB Delight portal with Phase 2 enhancements.
# v1/v2 sources stay in src/ (tags v1.0, v2.0); their built copies live in releases/.
import pathlib
root = pathlib.Path(__file__).parent
d = root / 'src3'
html = (d / 'shell.html').read_text(encoding='utf-8')
css = (d / 'styles.css').read_text(encoding='utf-8')
js = '\n'.join((d / f).read_text(encoding='utf-8') for f in ['data.js', 'app.js', 'pages.js', 'phase2.js']) + '\nboot();\n'
out = html.replace('/*CSS*/', css).replace('/*JS*/', js)
p = root / 'PMB_Delight_Module_Prototype.html'
p.write_text(out, encoding='utf-8', newline='\n')
print(p, len(out))
