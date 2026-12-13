const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const bundle=JSON.parse(fs.readFileSync('patches/final-acceptance/operations.json'));assert.equal(bundle.status,'NOT DEPLOYED');
const files=['workflows/main-workflow.json','workflows/supporting-workflows/controlled-runner-workflow.json','workflows/supporting-workflows/reconciliation-workflow.json'];
const workflows=Object.fromEntries(files.map(f=>{const w=JSON.parse(fs.readFileSync(f));return [w.id,w]}));
for(const patch of bundle.patches){const w=workflows[patch.workflowId];assert(w);for(const op of patch.operations){const n=op.nodeName?w.nodes.find(n=>n.name===op.nodeName):null;if(op.type==='addNode'){assert(!w.nodes.some(n=>n.name===op.node.name));w.nodes.push({...op.node,id:'candidate-'+w.nodes.length});}else if(op.type==='setNodeSettings'){assert(n);Object.assign(n,op.settings);}else if(op.type==='updateNodeParameters'){assert(n);n.parameters=op.parameters;}else if(op.type==='removeConnection'){w.connections[op.source].main[0]=w.connections[op.source].main[0].filter(t=>t.node!==op.target);}else if(op.type==='addConnection'){w.connections[op.source]??={main:[[]]};w.connections[op.source].main[0].push({node:op.target,type:'main',index:0});}else if(op.type==='addNodeGroup'){w.nodeGroups??=[];w.nodeGroups.push({name:op.name,nodeNames:op.nodeNames});}}
const names=new Set(w.nodes.map(n=>n.name));for(const [name,connections] of Object.entries(w.connections)){assert(names.has(name));for(const ports of Object.values(connections))for(const targets of ports)for(const t of targets)assert(names.has(t.node));}
for(const n of w.nodes)if(n.parameters.jsCode)new vm.Script('(function(){'+n.parameters.jsCode+'\n})()');
assert.equal(w.active,false);
}
const main=workflows[files.map(f=>JSON.parse(fs.readFileSync(f))).find(w=>w.name==='P01 | Intelligent Email Management').id];
assert.equal(main.nodes.length,44);assert.equal(main.connections['Controlled Demo Input'].main[0][0].node,'Validate Controlled Gmail ID');assert.equal(main.nodes.find(n=>n.name==='Prepare Human Review Draft').retryOnFail,undefined);
console.log(JSON.stringify({kind:'local candidate patch application, connection and syntax checks; not n8n SDK/runtime validation',status:'PASS',candidate_workflows:3,candidate_main_nodes:44},null,2));
