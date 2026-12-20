from pathlib import Path
from hashlib import sha256
import sys,os,shutil
path,backup=map(Path,sys.argv[1:])
assert path.is_file() and not path.is_symlink()
src=path.read_bytes()
old='e34de1884ac4f21969bc55451e02af596d831588186b44e60e092f5f9e3068e7'
new='f6d76abbea2381b90a94d87c47b399aab5a0073fb031ce05c1afc965ee720a10'
if sha256(src).hexdigest()==new:sys.exit(0)
assert sha256(src).hexdigest()==old
s=src.decode()
for a,b in [
 ('<button class="letterbox" id="open"','<button class="letterbox" disabled id="open"'),
 ('<span>轻触信封，开启回忆</span>','<span id="mailProgress" role="status">正在加载回忆…</span>'),
 ("$('open').onclick=openMail;", """$('open').onclick=openMail;
$('open').disabled=false;
$('mailProgress').textContent='轻触信封，开启回忆';
"""),
 ('#mail{position:absolute;', '#open:disabled{cursor:progress}#mail{position:absolute;')
]:
 assert s.count(a)==1
 s=s.replace(a,b)
data=s.encode()
print(sha256(data).hexdigest())
assert sha256(data).hexdigest()==new
if not backup.exists():shutil.copy2(path,backup)
temp=path.with_name('.memories-updated.html')
with temp.open('xb') as f:f.write(data)
shutil.copymode(path,temp)
os.replace(str(temp),str(path))
