from pathlib import Path
from hashlib import sha256
import json
root=Path('/www/wwwroot/mindsleap/site/public').resolve(strict=True)
files={}
for p in root.rglob('*'):
    rel=p.relative_to(root)
    if any(s.startswith('.') for s in rel.parts) or not p.is_file() or p.is_symlink() or root not in p.resolve().parents: continue
    name=rel.as_posix()
    digest=sha256()
    with p.open('rb') as data:
        for chunk in iter(lambda:data.read(1024*1024),b''):
            digest.update(chunk)
    files[name]={'sha256':digest.hexdigest(),'bytes':p.stat().st_size}
print(json.dumps(files,sort_keys=True,separators=(',',':')))
