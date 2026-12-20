from pathlib import Path
import hashlib,io,json,os,subprocess,sys,tarfile

site,manifest,out,public_key=map(Path,sys.argv[1:])
root=site/'public';local=json.loads(manifest.read_text())
out.mkdir(parents=True,exist_ok=True);os.chmod(out,0o700)
files={};changed=[];preserved=[]
for p in sorted(root.rglob('*')):
    rel=p.relative_to(root)
    if not p.is_file() or p.is_symlink() or any(x.startswith('.') for x in rel.parts):continue
    if root.resolve() not in p.resolve().parents:continue
    digest=hashlib.sha256(p.read_bytes()).hexdigest()
    name=rel.as_posix();files[name]={'sha256':digest,'bytes':p.stat().st_size}
    if local['files'].get(name)!=digest:
        (preserved if name in local['preserve_local'] else changed).append(name)
report={'files':files,'downloaded':changed,'preserved_local':preserved}
key=out/'event.pem'
subprocess.run(['openssl','genrsa','-out',str(key),'3072'],check=True,stderr=subprocess.DEVNULL)
key.chmod(0o600)
subprocess.run(['openssl','rsa','-in',str(key),'-pubout','-out',str(out/'event-public.pem')],check=True)
archive=out/'snapshot.tar.gz'
with tarfile.open(archive,'w:gz') as tar:
    tar.add(out/'event-public.pem',arcname='routing/event-public.pem',recursive=False)
    data=json.dumps(report,ensure_ascii=False,indent=2).encode()
    item=tarfile.TarInfo('manifest.json');item.size=len(data);tar.addfile(item,io.BytesIO(data))
    for name in ['next.config.ts','src/middleware.ts','.next/routes-manifest.json','.next/server/middleware-manifest.json']:
        p=site/name
        if p.is_file():tar.add(p,arcname='routing/'+name,recursive=False)
envelope={'password':os.urandom(32).hex(),'sha256':hashlib.sha256(archive.read_bytes()).hexdigest()}
secret=out/'password';secret.write_text(envelope['password']);secret.chmod(0o600)
subprocess.run(['openssl','enc','-aes-256-cbc','-salt','-pbkdf2','-in',str(archive),'-out',str(out/'snapshot.enc'),'-pass','file:'+str(secret)],check=True)
subprocess.run(['openssl','pkeyutl','-encrypt','-pubin','-inkey',str(public_key),'-pkeyopt','rsa_padding_mode:oaep','-pkeyopt','rsa_oaep_md:sha256','-out',str(out/'envelope.enc')],input=json.dumps(envelope).encode(),check=True)
archive.unlink();secret.unlink()
print(json.dumps({'server_files':len(files),'changed_files':len(changed),'preserved_local':len(preserved),'encrypted_bytes':(out/'snapshot.enc').stat().st_size}))
