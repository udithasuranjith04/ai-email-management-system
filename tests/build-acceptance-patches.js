const fs=require('node:fs'),{validateControlledRequests,summarizeQueueOutputs}=require('../src/runtime-guards');
const read=p=>JSON.parse(fs.readFileSync(p));const main=read('workflows/main-workflow.json'),runner=read('workflows/supporting-workflows/controlled-runner-workflow.json'),recon=read('workflows/supporting-workflows/reconciliation-workflow.json');
const guardCode=validateControlledRequests.toString()+"\nreturn validateControlledRequests($input.all());";
const summaryCode=summarizeQueueOutputs.toString()+"\nreturn [{json:summarizeQueueOutputs($input.all(),$('Select Validated Demo IDs').all())}];";
const oldReceipt=main.nodes.find(n=>n.name==='Return Live Processing Receipt').parameters.jsCode;
const receipt=oldReceipt.replace("processing_status:r?r.processing_status:'already_recorded'","processing_status:r?r.processing_status:(['completed','review_required'].includes($('Read Prior Processing State').first().json.status)?'already_recorded':'reconciliation_required')");
if(receipt===oldReceipt)throw Error('Unexpected receipt baseline; inspect live configuration');
const retry={retryOnFail:true,maxTries:3,waitBetweenTries:5000};
const patches=[
{workflowId:main.id,operations:[
{type:'addNode',node:{name:'Validate Controlled Gmail ID',type:'n8n-nodes-base.code',typeVersion:2,position:[-940,352],parameters:{mode:'runOnceForAllItems',jsCode:guardCode}}},
{type:'removeConnection',source:'Controlled Demo Input',target:'Retrieve Complete Demo Email'},
{type:'addConnection',source:'Controlled Demo Input',target:'Validate Controlled Gmail ID'},
{type:'addConnection',source:'Validate Controlled Gmail ID',target:'Retrieve Complete Demo Email'},
{type:'addNodeGroup',name:'Validate Controlled Input',nodeNames:['Validate Controlled Gmail ID','Retrieve Complete Demo Email'],description:'Reject invalid controlled IDs before Gmail retrieval; no Google request on invalid input.'},
{type:'setNodeSettings',nodeName:'Upsert Email Register',settings:retry},
{type:'updateNodeParameters',nodeName:'Return Live Processing Receipt',replace:true,parameters:{mode:'runOnceForAllItems',jsCode:receipt}}
]},
{workflowId:runner.id,operations:[
{type:'setNodeSettings',nodeName:'Process Each Demo Message',settings:{onError:'continueRegularOutput',retryOnFail:false}},
{type:'updateNodeParameters',nodeName:'Controlled Demo Options',replace:true,parameters:{mode:'raw',jsonOutput:JSON.stringify({q_suffix:'subject:"New business service inquiry"',test_fault:''}),options:{}}},
{type:'addNode',node:{name:'Summarize Demo Queue Outcomes',type:'n8n-nodes-base.code',typeVersion:2,position:[1100,0],parameters:{mode:'runOnceForAllItems',jsCode:summaryCode}}},
{type:'addConnection',source:'Process Each Demo Message',target:'Summarize Demo Queue Outcomes'}
]},
{workflowId:recon.id,operations:[{type:'setNodeSettings',nodeName:'Reconcile Register by Message Key',settings:retry}]}
];
fs.mkdirSync('patches/final-acceptance',{recursive:true});
fs.writeFileSync('patches/final-acceptance/operations.json',JSON.stringify({status:'NOT DEPLOYED',reason:'n8n MCP tools became unavailable; fresh installed-contract validation and runtime tests required',whole_workflow_retry:false,draft_create_retry:false,patches},null,2)+'\n');
console.log(JSON.stringify({candidate_workflows:patches.length,status:'NOT DEPLOYED'},null,2));
