"""Update only the invitation from a verified previous version (Python 3.6)."""
from pathlib import Path
import gzip, hashlib, json, os, shutil, sys

page, delta_file, backup = map(Path, sys.argv[1:])
delta = json.loads(gzip.decompress(delta_file.read_bytes()).decode('utf-8'))
original = page.read_bytes()
digest = hashlib.sha256(original).hexdigest()
if digest == delta['after']:
    print('Invitation already matches the requested update.')
    sys.exit(0)
assert digest == delta['before'], 'Live invitation has changed; refusing to overwrite it'
lines = original.decode('utf-8').splitlines(True)
parts = []
for op in delta['ops']:
    if 'copy' in op:
        start, end = op['copy']
        assert 0 <= start <= end <= len(lines)
        parts.append(''.join(lines[start:end]))
    else:
        parts.append(op['text'])
updated = ''.join(parts).encode('utf-8')
assert hashlib.sha256(updated).hexdigest() == delta['after'], 'Update integrity check failed'
backup.parent.mkdir(parents=True, exist_ok=True)
assert not backup.exists(), 'Backup already exists'
shutil.copy2(page, backup)
temporary = page.with_name('.index-update-next')
temporary.write_bytes(updated)
shutil.copystat(page, temporary)
os.replace(temporary, page)
print('Invitation updated; previous version backed up; SHA256 verified.')
