#!/usr/bin/env python3
"""Build The Cortland Companion into one self-contained HTML file.

  python3 build.py            light build -> dist/cortland-companion.html (the claude.ai artifact, under 16 MB)
  python3 build.py --full     full build  -> dist/cortland-companion-full.html (every PDF embedded, for hosting)
  python3 build.py --check FILE   build light and compare it with FILE (exact match except the gzip bytes of fac-data)

No dependencies beyond the Python 3 standard library.
"""
import base64, gzip, json, os, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
P = lambda *a: os.path.join(ROOT, *a)
rd = lambda p: open(P(p), encoding='utf-8', newline='').read()
rb = lambda p: open(P(p), 'rb').read()


def images():
    m = json.loads(rd('assets/img/manifest.json'))
    out = ''.join(e['before'] + (rd('assets/img/' + e['file']) if e.get('raw') else base64.b64encode(rb('assets/img/' + e['file'])).decode()) for e in m['entries'])
    return out + m['tail']


def block(b):
    if b['type'] == 'json':
        return rd(b['src'])
    raw = rb(b['src'])
    if b['type'] == 'gzip-base64':
        raw = gzip.compress(raw, compresslevel=9, mtime=0)
    return base64.b64encode(raw).decode()


def build(full=False):
    cfg = json.loads(rd('build.json'))
    html = rd('src/index.html')
    html = html.replace('@@CSS@@', ''.join(rd('src/styles/' + f) for f in cfg['css']), 1)
    js = ''.join(rd('src/js/' + f) for f in cfg['js']).replace('@@IMG@@', images(), 1)
    html = html.replace('@@JS:main@@', js, 1)
    for t in cfg['js_tail']:
        # the full build has every PDF, so it leaves out the light build's missing-PDF fallback
        code = '' if (full and t == 'light-pdf-fallback') else rd(f'src/js-tail/{t}.js')
        html = html.replace(f'@@JS:{t}@@', code, 1)
    for b in cfg['blocks']:
        html = html.replace(f'@@DATA:{b["id"]}@@', block(b), 1)
    if full:
        extra = ''.join(f'<script type="application/octet-stream" id="{p["id"]}">{base64.b64encode(rb(p["src"])).decode()}</script>\n'
                        for p in cfg['pdfs'] if not p['light'])
        anchor = '<script type="application/json" id="resp-data">'
        html = html.replace(anchor, extra + anchor, 1)
    out = P(cfg['output']['full' if full else 'light'])
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, 'w', encoding='utf-8', newline='').write(html)
    return out, html


def check(other):
    _, html = build(False)
    ref = open(other, encoding='utf-8', newline='').read()
    import re
    pat = re.compile(r'(<script type="application/octet-stream" id="fac-data">)([^<]*)(</script>)')
    fa, fb = pat.search(html), pat.search(ref)
    same_fac = gzip.decompress(base64.b64decode(fa.group(2))) == gzip.decompress(base64.b64decode(fb.group(2)))
    strip = lambda h: pat.sub(r'\1\3', h)
    same_rest = strip(html) == strip(ref)
    print(f'rest of file identical: {same_rest}\nfacilities dashboard identical after unzip: {same_fac}')
    return same_rest and same_fac


if __name__ == '__main__':
    if '--check' in sys.argv:
        sys.exit(0 if check(sys.argv[sys.argv.index('--check') + 1]) else 1)
    out, html = build('--full' in sys.argv)
    print(f'{out}  {len(html.encode()) / 1e6:.1f} MB')
