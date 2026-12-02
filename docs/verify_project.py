"""Offline structural checks for the LifeLink HCI project bundle."""
from pathlib import Path
from html.parser import HTMLParser
import re, sys
ROOT = Path(__file__).resolve().parents[1]

class AuditParser(HTMLParser):
    def __init__(self):
        super().__init__(); self.ids=set(); self.dupes=[]; self.files=[]
    def handle_starttag(self, tag, attrs):
        attrs=dict(attrs)
        if 'id' in attrs:
            if attrs['id'] in self.ids: self.dupes.append(attrs['id'])
            self.ids.add(attrs['id'])
        for key in ('src','href'):
            value=attrs.get(key,'')
            if value and not value.startswith(('http://','https://','mailto:','#','tel:','data:','javascript:')):
                self.files.append(value.split('#')[0].split('?')[0])

errors=[]
for relative in ['index.html','styles.css','app.js','README.md']:
    if not (ROOT/relative).is_file(): errors.append(f'Missing required file: {relative}')
parser=AuditParser()
parser.feed((ROOT/'index.html').read_text(encoding='utf-8'))
if parser.dupes: errors.append('Duplicate HTML IDs: '+', '.join(parser.dupes))
for asset in parser.files:
    if asset and not (ROOT/asset).exists(): errors.append(f'Broken local asset reference: {asset}')
js=(ROOT/'app.js').read_text(encoding='utf-8')
# Confirm ID selectors used directly by JS are present in the HTML.
for selector in re.findall(r"\$\('#([A-Za-z][\w-]*)'\)", js):
    if selector not in parser.ids: errors.append(f'JavaScript references missing HTML id: {selector}')
if 'localStorage' not in js: errors.append('Expected localStorage persistence not found')
css=(ROOT/'styles.css').read_text(encoding='utf-8')
if '@media(max-width:700px)' not in css: errors.append('Mobile responsive breakpoint missing')
if 'prefers-reduced-motion' not in css: errors.append('Reduced-motion accessibility support missing')
print(f'HTML IDs checked: {len(parser.ids)}')
print(f'Local HTML assets checked: {len(parser.files)}')
print('CSS responsive/accessibility checks: included')
if errors:
    print('FAIL')
    for error in errors: print(' -',error)
    sys.exit(1)
print('PASS - structural project checks completed')
