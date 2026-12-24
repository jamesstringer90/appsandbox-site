"""Apply the shared site icon set to page and standalone demo heads."""
import re
import shutil

ICONS = """<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48 64x64" type="image/x-icon"/>
<link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png"/>
<link rel="icon" href="/favicon-96x96.png" sizes="96x96" type="image/png"/>
<link rel="icon" href="/assets/1bd6d68bc7bcb9cb.svg" sizes="any" type="image/svg+xml"/>
<link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180"/>"""

def add_icons(root, assets):
    for name in re.findall(r'href="/([^"]+)"', ICONS):
        if '/' not in name and (assets/name).resolve() != (root/name).resolve():
            shutil.copyfile(assets/name, root/name)
    for path in root.rglob('*.html'):
        if path.relative_to(root).parts[0] in ('source','motion','dist','.git'):
            continue
        html = path.read_text()
        if ICONS in html:
            continue
        head, end, body = html.partition('</head>')
        if not end:
            raise ValueError(str(path))
        head = re.sub(r'<link\b[^>]*\brel="(?:icon|apple-touch-icon)"[^>]*>', '', head)
        path.write_text(head + ICONS + end + body)
