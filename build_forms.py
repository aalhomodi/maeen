import json, sys
sys.path.insert(0, '/home/claude/site')
from specs import SPECS, LANDSCAPE
tpl = open('/home/claude/site/engine.tpl.html').read()
logo = open('/home/claude/web/logo.b64').read()
for code, (title, spec) in SPECS.items():
    land = code in LANDSCAPE
    h = (tpl.replace('@@TITLE@@', title).replace('@@CODE@@', code)
            .replace('@@SPEC@@', json.dumps(spec, ensure_ascii=False).replace('<', '\\u003c'))
            .replace('@@W@@', '297mm' if land else '210mm').replace('@@PAGE@@', 'A4 landscape' if land else 'A4')
            .replace('@@ZOOM@@', '.74' if code in ('05',) else '.82').replace('@@LOGO@@', logo))
    open(f'/home/claude/site/forms/{code}.html', 'w').write(h)
print('ok', len(SPECS))
