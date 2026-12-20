"""Add only the Christmas event route, preserving existing CN runtime routes."""
from pathlib import Path
import argparse,copy,json,os,shutil,subprocess

parser=argparse.ArgumentParser()
parser.add_argument('site',type=Path)
parser.add_argument('--backup',type=Path,required=True)
parser.add_argument('--source-only',action='store_true')
args=parser.parse_args();site=args.site
target='/2026Christmas';destination=target+'/index.html'
exemption='2026Christmas(?:/|$)|'

def exempt(value):
    if exemption in value:return value
    assert value.count('(?!')==1 and 'api|' in value and '_next|' in value,'Unexpected language matcher; refusing broad replacement'
    return value.replace('(?!','(?!'+exemption,1)

changes={}
middleware=site/'src/middleware.ts';old_middleware=middleware.read_text()
changes[middleware]=exempt(old_middleware).encode()
config=site/'next.config.ts';old_config=config.read_text()
new_config=old_config
if f'source: "{target}"' not in new_config:
    marker='beforeFiles: [';assert new_config.count(marker)==1
    entry=f'\n        {{ source: "{target}", destination: "{destination}" }},\n        {{ source: "{target}/", destination: "{destination}" }},'
    new_config=new_config.replace(marker,marker+entry,1)
else:
    assert f'source: "{target}", destination: "{destination}"' in new_config
changes[config]=new_config.encode()

if not args.source_only:
    middleware_file=site/'.next/server/middleware-manifest.json'
    routes_file=site/'.next/routes-manifest.json'
    before=json.loads(middleware_file.read_text());after=copy.deepcopy(before);count=0
    for entry in after.get('middleware',{}).values():
        for matcher in entry.get('matchers',[]):
            if '(?!' in matcher['regexp'] and 'api|' in matcher['regexp']:
                matcher['regexp']=exempt(matcher['regexp'])
                matcher['originalSource']=exempt(matcher['originalSource']);count+=1
    assert count==1,f'Expected one language matcher, found {count}'
    old_routes=json.loads(routes_file.read_text());routes=copy.deepcopy(old_routes)
    entries=routes['rewrites']['beforeFiles'];assert isinstance(entries,list)
    present=[r for r in entries if r.get('source') in [target,target+'/']]
    if present:assert all(r.get('destination')==destination for r in present),'Existing event route points elsewhere'
    else:entries.insert(0,{'source':target,'destination':destination,'regex':'^/2026Christmas(?:/)?$'})
    checks=r'''
const fs=require('fs');const {before,after,routes,target,destination}=JSON.parse(fs.readFileSync(0,'utf8'));
const matches=(data,p)=>Object.values(data.middleware).some(e=>e.matchers.some(m=>new RegExp(m.regexp).test(p)));
for(const p of ['/zh','/case','/case/private'])if(!matches(before,p))throw Error('Unexpected baseline matcher: '+p);
for(const p of [target,target+'/',target+'/index.html'])if(matches(after,p))throw Error('New invitation intercepted: '+p);
const unchanged=['/','/zh','/en','/zh/news','/case','/case/private','/product','/proposal','/office','/api/events/2026november8','/_next/static/file.js','/event/2026november8','/event/qinghuaemba','/event/ai-employee','/zh/2026Christmas','/event/2026december15','/event/2026december15/index.html','/2026Christmas0','/2026Christmas-other','/event/2026december16'];
for(const p of unchanged)if(matches(before,p)!==matches(after,p))throw Error('Unrelated matcher changed: '+p);
const r=routes.rewrites.beforeFiles.find(r=>r.source===target);
for(const p of [target,target+'/'])if(!new RegExp(r.regex).test(p)||r.destination!==destination)throw Error('Missing invitation rewrite');
for(const p of unchanged)if(new RegExp(r.regex).test(p))throw Error('Invitation rewrite too broad: '+p);
console.log('Verified exact invitation route and unchanged route matches.');
'''
    subprocess.run(['node','-e',checks],input=json.dumps({'before':before,'after':after,'routes':routes,'target':target,'destination':destination}),universal_newlines=True,check=True)
    changes[middleware_file]=(json.dumps(after,ensure_ascii=False)+'\n').encode()
    changes[routes_file]=(json.dumps(routes,ensure_ascii=False)+'\n').encode()

# Validation finishes before any write. All modified source/runtime files are recoverable.
args.backup.mkdir(parents=True,exist_ok=True)
for path,data in changes.items():
    if path.read_bytes()==data:continue
    backup=args.backup/path.relative_to(site);backup.parent.mkdir(parents=True,exist_ok=True)
    if not backup.exists():shutil.copy2(path,backup)
    temp=path.with_name(path.name+'.christmas-next');temp.write_bytes(data);shutil.copystat(path,temp);os.replace(temp,path)
print('Christmas event route configured without replacing other routes.')
