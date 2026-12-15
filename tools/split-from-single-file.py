"""One-time splitter: turns the single-file Companion into the project layout.
Usage: python3 split.py <live.html> <github.zip> <core.pdf> <out_dir>"""
import base64, gzip, json, os, re, sys, zipfile

src, gh_zip, core_pdf, out = sys.argv[1:5]
s = open(src, encoding='utf-8').read()

def w(path, data, mode='w'):
    p = os.path.join(out, path); os.makedirs(os.path.dirname(p), exist_ok=True)
    if mode == 'wb': open(p, 'wb').write(data)
    else: open(p, 'w', encoding='utf-8', newline='').write(data)

def slug(t):
    t = re.sub(r'\(.*?\)', '', t); t = re.sub(r'[^A-Za-z0-9]+', '-', t).strip('-').lower()
    return '-'.join(t.split('-')[:6]) or 'part'

template = s
# ---------- 1. CSS: first <style> block, split on "/* ---------- X ---------- */" ----------
a = s.find('<style>') + len('<style>'); b = s.find('</style>', a); css = s[a:b]
cuts = [0] + [m.start() for m in re.finditer(r'(?m)^/\* -{6,} ', css)] + [len(css)]
cuts = sorted(set(cuts)); css_files = []
for i in range(len(cuts) - 1):
    part = css[cuts[i]:cuts[i + 1]]
    m = re.match(r'/\* -{6,} (.*?) -{4,}', part)
    name = f'{i:02d}-{slug(m.group(1)) if m else "base"}.css'
    w(f'src/styles/{name}', part); css_files.append(name)
assert ''.join(open(os.path.join(out, 'src/styles', f), encoding='utf-8', newline='').read() for f in css_files) == css
template = template[:a] + '@@CSS@@' + template[b:]

# ---------- 2. data blocks ----------
EMB = {'sas-playbook-data': 'assets/embedded/sas-playbook.html', 'rs-playbook-data': 'assets/embedded/rs-playbook.html',
       'art-playbook-data': 'assets/embedded/art-playbook.html', 'dar-data': 'assets/embedded/daily-report-md-v22.html',
       'fac-data': 'assets/embedded/facilities-dashboard.html', 'gd-core': 'assets/pdf/gd-core.pdf'}
blocks = []
for m in list(re.finditer(r'<script type="application/(json|octet-stream)" id="([^"]+)">', template)):
    pass
def replace_block(tpl, idn):
    m = re.search(r'<script type="application/(json|octet-stream)" id="%s">' % re.escape(idn), tpl)
    a = m.end(); b = tpl.find('</script>', a); return tpl[:a] + f'@@DATA:{idn}@@' + tpl[b:], m.group(1), tpl[a:b]
for idn in ['sas-playbook-data', 'rs-playbook-data', 'art-playbook-data', 'dar-data', 'dtd-guide-index', 'onb-guides', 'hub-data', 'gd-core', 'fac-data', 'resp-data', 'cmap-data']:
    template, kind, body = replace_block(template, idn)
    if kind == 'json':
        w(f'data/{idn}.json', body); blocks.append({'id': idn, 'type': 'json', 'src': f'data/{idn}.json'})
    elif idn == 'fac-data':
        html = gzip.decompress(base64.b64decode(body)); w(EMB[idn], html, 'wb')
        blocks.append({'id': idn, 'type': 'gzip-base64', 'src': EMB[idn]})
    else:
        raw = base64.b64decode(body); w(EMB[idn], raw, 'wb'); blocks.append({'id': idn, 'type': 'base64', 'src': EMB[idn]})

# ---------- 3. main script: split on top-level section markers ----------
ms = template.find('<script>\n/* ---------- Images'); a = ms + len('<script>'); b = template.find('</script>\n<script>\n/* Light copy', a)
js = template[a:b]
# images: pull the IMG data URIs out into assets/img
i = js.find('const IMG=') + len('const IMG='); j = js.find('};', i) + 1
img = js[i:j]; parts = []; pos = 0; manifest = []
for k, mm in enumerate(re.finditer(r'"([A-Za-z0-9_]+)":\s*"data:(image/[a-z]+);base64,([A-Za-z0-9+/=]+)"', img)):
    key, mime, b64 = mm.groups(); ext = mime.split('/')[1]
    try:
        raw = base64.b64decode(b64, validate=True); ok = base64.b64encode(raw).decode() == b64
    except Exception: ok = False
    if ok: w(f'assets/img/{key}.{ext}', raw, 'wb'); f = f'{key}.{ext}'
    else: w(f'assets/img/{key}.{ext}.b64.txt', b64); f = f'{key}.{ext}.b64.txt'; print('kept as text:', key)
    manifest.append({'key': key, 'file': f, 'mime': mime, 'raw': not ok, 'before': img[pos:mm.start(3)]}); pos = mm.end(3)
manifest_tail = img[pos:]
w('assets/img/manifest.json', json.dumps({'entries': manifest, 'tail': manifest_tail}, indent=1, ensure_ascii=False))
js = js[:i] + '@@IMG@@' + js[j:]
markers = [m.start() for m in re.finditer(r'(?m)^/\* (?:-{10} |={17} |===== Cortland Legacy)', js)]
legacy_a = js.find('/* ===== Cortland Legacy'); legacy_b = js.find('return {page:legacyPage,bind:legacyBind}; })();', legacy_a)
markers = [x for x in markers if not (legacy_a < x < legacy_b)]
markers.append(js.find('function render(){'))
cuts = sorted(set([0] + markers + [len(js)])); js_files = []
names = {'Facilities (rebuilt from the Facilities Dashboard project record': 'facilities-rebuilt-UNUSED'}
for n in range(len(cuts) - 1):
    part = js[cuts[n]:cuts[n + 1]]
    if part.startswith('function render(){'): nm = 'render'
    else:
        mm = re.match(r'\s*/\*\s*[-=]+\s*(.*?)(?:\s*[-=]{4,}|\*/|\n)', part)
        title = mm.group(1) if mm else 'start'
        nm = next((v for k2, v in names.items() if title.startswith(k2)), slug(title))
    fn = f'{n:02d}-{nm}.js'; w(f'src/js/{fn}', part); js_files.append(fn)
template = template[:a] + '@@JS:main@@' + template[b:]
# trailing scripts
for tag, mark in [('light-pdf-fallback', '/* Light copy'), ('live-pilot', '/* ==========================================================================\n   Live data pilot')]:
    a = template.find('<script>\n' + mark) + len('<script>'); b = template.find('</script>', a)
    w(f'src/js-tail/{tag}.js', template[a:b]); template = template[:a] + f'@@JS:{tag}@@' + template[b:]
w('src/index.html', template)

# ---------- 4. PDFs for the full build ----------
z = zipfile.ZipFile(gh_zip)
pdfs = []
for n in z.namelist():
    if n.endswith('.pdf'):
        base = os.path.basename(n)
        if base == 'gd-core.pdf': continue  # newer RS edition from 12/8 is kept
        w(f'assets/pdf/{base}', z.read(n), 'wb')
for f in sorted(os.listdir(os.path.join(out, 'assets/pdf'))):
    stem = f[:-4]; idn = 'onb-pdf-' + stem[4:] if stem.startswith('onb-') else stem
    pdfs.append({'id': idn, 'src': f'assets/pdf/{f}', 'light': stem == 'gd-core'})
build = {'output': {'light': 'dist/cortland-companion.html', 'full': 'dist/cortland-companion-full.html'},
         'css': css_files, 'js': js_files, 'blocks': blocks, 'pdfs': pdfs,
         'js_tail': ['light-pdf-fallback', 'live-pilot']}
w('build.json', json.dumps(build, indent=1))
print('css', len(css_files), 'js', len(js_files), 'imgs', len(manifest), 'pdfs', len(pdfs))
