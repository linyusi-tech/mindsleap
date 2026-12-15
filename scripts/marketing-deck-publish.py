"""Publish only the marketing deck and its catalog entries; Python 3.6 compatible."""
from pathlib import Path
import hashlib, json, os, shutil, sys

stage, root, backup = map(Path, sys.argv[1:])
manifest = json.loads((stage / 'scripts/marketing-deck-release.json').read_text())
folder = 'site/public/decks/Yusi/ai-marketing-practice/'
catalogs = ['site/public/decks/Yusi/index.html', 'site/public/decks/index.html']
allowed = {folder + name for name in ['index.html', 'ai-marketing-practice.pdf', 'practice-tasks.html', 'event-ai-guide.html']} | set(catalogs)
assert set(manifest['files']) == allowed, 'Unexpected publication scope'
before = {}
for name, expected in manifest['files'].items():
    source = stage / name
    assert source.is_file() and hashlib.sha256(source.read_bytes()).hexdigest() == expected, 'Staged content mismatch: ' + name
    target = root / name
    actual = hashlib.sha256(target.read_bytes()).hexdigest() if target.is_file() else None
    if name in catalogs:
        assert actual in [manifest['before'][name], expected], 'Catalog changed: ' + name
    else:
        assert actual is None or actual == expected, 'Deck path already contains different content: ' + name
    before[name] = actual

# All content and previous versions are validated before any live write.
order = sorted(allowed - set(catalogs)) + catalogs
for name in order:
    target = root / name
    expected = manifest['files'][name]
    if before[name] == expected:
        continue
    current = hashlib.sha256(target.read_bytes()).hexdigest() if target.is_file() else None
    assert current == before[name], 'Concurrent edit detected: ' + name
    if target.is_file():
        saved = backup / name
        saved.parent.mkdir(parents=True, exist_ok=True)
        if not saved.exists():
            shutil.copy2(target, saved)
    target.parent.mkdir(parents=True, exist_ok=True)
    temporary = target.with_name('.' + target.name + '.marketing-next')
    shutil.copyfile(stage / name, temporary)
    os.chmod(temporary, target.stat().st_mode & 0o777 if target.exists() else 0o644)
    os.replace(temporary, target)

for name, expected in manifest['files'].items():
    assert hashlib.sha256((root / name).read_bytes()).hexdigest() == expected
print('Verified and published 6 scoped files; existing catalogs backed up.')
