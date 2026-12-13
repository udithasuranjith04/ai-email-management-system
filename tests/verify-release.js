const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
const files=[];function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){if(['.git','node_modules','work','infrastructure','local-infrastructure'].includes(e.name))continue;const f=path.join(dir,e.name);e.isDirectory()?walk(f):files.push(f);}}walk('.');
const tracked=cp.execFileSync('git',['ls-files'],{encoding:'utf8'}).trim().split('\n').filter(Boolean);
const privateConfig=f=>/^(?:\.env|compose\.ya?ml$|docker-compose.*\.ya?ml$|infrastructure\/|local-infrastructure\/)/.test(f);
for(const f of tracked)assert(!privateConfig(f),'Private configuration tracked: '+f);
let ignored=[];try{ignored=cp.execFileSync('git',['check-ignore','--stdin'],{input:files.join('\n'),encoding:'utf8',stdio:['pipe','pipe','ignore']}).trim().split('\n');}catch(e){ignored=String(e.stdout||'').trim().split('\n');}
for(let i=files.length-1;i>=0;i--)if(ignored.includes(files[i]))files.splice(i,1);
const suspicious=/sk-[A-Za-z0-9_-]{24,}|ya29\.[A-Za-z0-9_-]{20,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|Bearer [A-Za-z0-9._-]{30,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{50,}|GOCSPX-[A-Za-z0-9_-]{20,}|eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/;
const personal=/[A-Za-z0-9._%+-]+@gmail\.com|\/Users\/[A-Za-z0-9._-]+\/|\/home\/(?!node)[A-Za-z0-9._-]+\//;
const forbidden=['backups/','reference/'];for(const f of files)assert(!forbidden.some(p=>f.startsWith(p))&&!/\.(?:sqlite|db|pem|p12)$/.test(f),f);
// Ignored local configuration may exist; never read, delete or publish it.
const findings=files.filter(f=>suspicious.test(fs.readFileSync(f,'utf8'))||personal.test(fs.readFileSync(f,'utf8')));
const wf=files.filter(f=>f.startsWith('workflows/')&&f.endsWith('.json'));assert.equal(wf.length,11);
for(const f of wf){const w=JSON.parse(fs.readFileSync(f));assert.equal(w.active,false);assert.equal(Object.keys(w.pinData||{}).length,0);assert(w.id.startsWith('P01_'));for(const n of w.nodes){assert.equal(n.webhookId,undefined);if(n.credentials)for(const c of Object.values(n.credentials)){assert.equal(c.id,undefined);assert(c.name.startsWith('REMAP '));}if(n.type==='n8n-nodes-base.gmailTrigger')assert.equal(n.disabled,true);}}
const main=JSON.parse(fs.readFileSync('workflows/main-workflow.json'));const core=fs.readFileSync('src/core.js','utf8').replace(/module\.exports=\{normalize,decide\};/,'').trim();
for(const name of ['Normalize and Validate Email','Validate and Route Results'])assert(main.nodes.find(n=>n.name===name).parameters.jsCode.startsWith(core));
assert.equal(main.settings.callerPolicy,'workflowsFromAList');assert.equal(main.settings.errorWorkflow,'P01_ERROR_WORKFLOW');assert(!main.nodes.find(n=>n.name==='Prepare Human Review Draft').retryOnFail);
const sheets=main.nodes.find(n=>n.name==='Upsert Email Register');assert.equal(sheets.parameters.options.cellFormat,'RAW');assert.deepEqual(sheets.parameters.columns.matchingColumns,['Message Key']);
const license=fs.readFileSync('LICENSE','utf8');assert(license.startsWith('MIT License'));assert(license.includes('Copyright (c) 2026 Uditha Suranjith'));
let revisions=[];try{revisions=cp.execFileSync('git',['rev-list','--all'],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim().split(/\s+/).filter(Boolean);}catch{}
const historyFindings=[];for(const rev of revisions)for(const f of cp.execFileSync('git',['ls-tree','-r','--name-only',rev],{encoding:'utf8'}).trim().split('\n').filter(Boolean)){assert(!forbidden.some(p=>f.startsWith(p))&&!privateConfig(f));const content=cp.execFileSync('git',['show',rev+':'+f],{encoding:'utf8',maxBuffer:20*1024*1024});if(suspicious.test(content)||personal.test(content))historyFindings.push({rev,file:f});}
assert.deepEqual(findings,[]);assert.deepEqual(historyFindings,[]);
const result={status:'PASS',scope:'secret/private-path patterns and portable-export safeguards; not an exhaustive detector',files_scanned:files.length,history_commits_scanned:revisions.length,workflow_exports:11,findings,historyFindings,MIT_license:true,recurring_trigger_disabled:true};
if(!process.argv.includes('--check-only'))fs.writeFileSync('tests/security-scan.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
