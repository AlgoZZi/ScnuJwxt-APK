"""Read a local, single-APK Android release and refresh the static download metadata."""
from pathlib import Path
from datetime import date
import argparse
import hashlib
import json
import re

parser = argparse.ArgumentParser()
parser.add_argument('release_dir', type=Path)
parser.add_argument('--date', type=date.fromisoformat, required=True)
args = parser.parse_args()
docs = Path(__file__).resolve().parents[1] / 'docs'
metadata = json.loads((args.release_dir / 'output-metadata.json').read_text(encoding='utf-8'))
if metadata['applicationId'] != 'com.example.scnujwxt' or metadata['variantName'] != 'release':
    raise ValueError('Expected the SCNU Academic release build')
element, = metadata['elements']
apk = args.release_dir / element['outputFile']
version = 'v' + element['versionName']
if not re.fullmatch(r'v\d+(?:\.\d+)+',version) or apk.suffix != '.apk' or apk.parent != args.release_dir:
    raise ValueError('Invalid APK path or version')
size = apk.stat().st_size
info = dict(version=version, date=args.date.isoformat(), size=size,
            sha256=hashlib.sha256(apk.read_bytes()).hexdigest())
files = {}
for name in ['index.html', 'en.html']:
    path = docs / name
    html = path.read_text(encoding='utf-8')
    for tag, value, count in [('span data-version',version,3), ('span data-size',f'{size/1048576:.1f} MiB',1), ('time',info['date'],1)]:
        html, changed = re.subn(f'<{tag}>[^<]*', f'<{tag}>{value}', html)
        if changed != count:
            raise ValueError(f'Unexpected {tag} count in {name}')
    files[path] = html
files[docs / 'release.js'] = ('// 本地正式包归档信息。用 scripts/update_release.py 同步。\nconst archivedRelease = '
                              + json.dumps(info, separators=(',', ':')) + ';\n')
for path, content in files.items():
    if path.read_text(encoding='utf-8') != content:
        path.write_bytes(content.encode('utf-8'))
print(info)
