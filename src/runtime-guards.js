function validateControlledRequests(items) {
  if (!Array.isArray(items) || items.length !== 1) throw new Error('P01_EXPECT_ONE_CHILD_MESSAGE: use Controlled Demo Runner with one Gmail ID per child.');
  const request = items[0]?.json;
  if (!request || typeof request.id !== 'string' || !/^[0-9a-f]{10,32}$/i.test(request.id)) {
    throw new Error('P01_INVALID_GMAIL_ID: Controlled Demo Input requires a Gmail id; use Controlled Demo Runner, or Manual Trigger for isolated simulation.');
  }
  const fault = request.test_fault ?? '';
  if (!['','after_draft'].includes(fault)) throw new Error('P01_INVALID_TEST_CONTROL');
  return [{json:{id:request.id,test_fault:fault},pairedItem:{item:0}}];
}
function summarizeQueueOutputs(outputs, requests) {
  const outcomes = requests.map(request=>({message_id:request.json.id,processing_status:'reconciliation_required',execution_outcome:'failed',error_code:'P01_MISSING_CHILD_RECEIPT',requires_reconciliation:true}));
  const seen=new Set();
  for (const item of outputs) {
    const r=item.json || {};
    const pair=Array.isArray(item.pairedItem)?item.pairedItem[0]:item.pairedItem;
    let index=Number.isInteger(pair?.item)?pair.item:requests.findIndex(x=>x.json.id===r.message_id);
    if(index<0 || index>=requests.length || seen.has(index)) throw new Error('P01_QUEUE_PAIRING_UNRESOLVED');
    seen.add(index);
    const failed=Object.hasOwn(r,'error');
    const inputError=failed && /P01_INVALID_GMAIL_ID|P01_EXPECT_ONE_CHILD_MESSAGE|P01_INVALID_TEST_CONTROL/.test(String(r.error?.message ?? r.error));
    const status=failed ? (inputError?'failed':'reconciliation_required') : r.processing_status==='already_recorded' ? 'skipped' : ['completed','review_required','busy','reconciliation_required'].includes(r.processing_status) ? r.processing_status : 'reconciliation_required';
    outcomes[index]={message_id:requests[index].json.id,processing_status:status,execution_outcome:failed?'failed':status==='busy'?'busy':status==='skipped'?'skipped':status==='reconciliation_required'?'needs_review':'completed',error_code:failed?(inputError?'P01_INVALID_GMAIL_ID':'P01_CHILD_FAILED'):status==='reconciliation_required'?'P01_CHECKPOINT_REVIEW_REQUIRED':'',requires_reconciliation:status==='reconciliation_required',child_execution_id:r.execution_id||item.metadata?.subExecution?.executionId||'',draft_created:r.draft_created===true};
  }
  return {total:outcomes.length,counts:outcomes.reduce((a,r)=>(a[r.processing_status]=(a[r.processing_status]||0)+1,a),{}),outcomes};
}
module.exports={validateControlledRequests,summarizeQueueOutputs};
