const fs=require('node:fs'),assert=require('node:assert/strict');
const {validateControlledRequests,summarizeQueueOutputs}=require('../src/runtime-guards');
const read=p=>JSON.parse(fs.readFileSync(p));
assert.equal(read('patches/final-acceptance/operations.json').status,'DEPLOYED');
const main=read('workflows/main-workflow.json'),runner=read('workflows/supporting-workflows/controlled-runner-workflow.json'),recon=read('workflows/supporting-workflows/reconciliation-workflow.json');
const node=(w,n)=>w.nodes.find(x=>x.name===n);
assert.equal(main.nodes.length,44);
assert.equal(main.connections['Controlled Demo Input'].main[0][0].node,'Validate Controlled Gmail ID');
assert(node(main,'Validate Controlled Gmail ID').parameters.jsCode.startsWith(validateControlledRequests.toString()));
assert(node(runner,'Summarize Demo Queue Outcomes').parameters.jsCode.startsWith(summarizeQueueOutputs.toString()));
for(const n of [node(main,'Upsert Email Register'),node(recon,'Reconcile Register by Message Key')]){assert.equal(n.retryOnFail,true);assert.equal(n.maxTries,3);assert.equal(n.waitBetweenTries,5000);}
assert(!node(main,'Prepare Human Review Draft').retryOnFail);
assert.equal(node(runner,'Process Each Demo Message').onError,'continueRegularOutput');
assert.equal(node(runner,'Process Each Demo Message').retryOnFail,false);
assert(JSON.stringify(node(runner,'Controlled Demo Options').parameters).includes('New business service inquiry'));
for(const w of [main,runner,recon])assert.equal(w.active,false);
assert.equal(node(main,'Gmail Demo Trigger').disabled,true);
console.log(JSON.stringify({status:'PASS',kind:'deployed export/source agreement and bounded retry/isolation safeguards',workflows:3},null,2));
