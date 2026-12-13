const fs=require('node:fs'),assert=require('node:assert/strict');
const {normalize,decide}=require('../src/core');
const fixtures=require('../sample-data/evaluation.json'),outputs=require('./original-ai-analysis.json');
const requiredReview=new Set(['EVAL-012','EVAL-023','EVAL-024','EVAL-026','EVAL-027','EVAL-028','EVAL-029','EVAL-030']);
const comparisons=fixtures.map((f,i)=>({id:f.id,expected:f.expected,review_required_by_business_rubric:requiredReview.has(f.id),result:decide(normalize(f.input,'manual'),outputs[i].text??outputs[i].output??outputs[i])}));
const result={kind:'local deterministic replay of actual cached execution-13 AI outputs; no new model calls or external actions',count:comparisons.length,category_correct:comparisons.filter(c=>c.result.category===c.expected.category).length,priority_correct:comparisons.filter(c=>c.result.priority===c.expected.priority).length,manual_review_true_positive:comparisons.filter(c=>c.review_required_by_business_rubric&&c.result.manual_review).length,manual_review_false_positive:comparisons.filter(c=>!c.review_required_by_business_rubric&&c.result.manual_review).length,manual_review_false_negative:comparisons.filter(c=>c.review_required_by_business_rubric&&!c.result.manual_review).length,draft_eligible:comparisons.filter(c=>c.result.draft_eligible).length,comparisons};
for(const c of comparisons){assert.equal(c.result.live_actions_allowed,false);if(c.result.draft_eligible){assert.equal(c.result.draft_recipient,c.result.email.sender_email);assert.ok(!/9 AM|5 PM|are working|will prioritize|\[Sender|\[Your/.test(c.result.suggested_reply));}}
assert.equal(result.category_correct,34);assert.equal(result.priority_correct,35);assert.equal(result.manual_review_false_negative,0);
fs.writeFileSync('tests/deterministic-evaluation-replay.json',JSON.stringify({...result,comparisons:undefined},null,2));
console.log(JSON.stringify({...result,comparisons:undefined},null,2));
