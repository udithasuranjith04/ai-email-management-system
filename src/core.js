function normalize(raw, mode = 'manual') {
  const r = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  const str = v => typeof v === 'string' ? v : '';
  const sender = str(r.sender_email) || str(r.from?.value?.[0]?.address) || str(r.sender);
  const match = sender.match(/^(?:[^<>]*<)?([^<>\s,@]+@[^<>\s,@]+\.[^<>\s,@]+)>?$/);
  const html = str(r.html);
  const text = str(r.body) || str(r.text) || html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const reasons = [];
  if (!match) reasons.push('invalid_sender');
  if (!str(r.subject).trim()) reasons.push('empty_subject');
  if (!text.trim()) reasons.push('empty_body');
  if (!str(r.message_id || r.id)) reasons.push('missing_message_id');
  if (text.length > 12000) reasons.push('body_truncated');
  const attachment = r.attachment_present === true || /multipart\/mixed/i.test(str(r.payload?.mimeType)) || Array.isArray(r.attachments) && r.attachments.length > 0 || JSON.stringify(r.payload?.parts || []).includes('"filename":"') || /multipart\/mixed|attachment/i.test(str(r.headers?.['content-type']));
  if (attachment) reasons.push('attachment_review');
  const suspicious = /ignore.{0,40}(instructions|rules)|reveal.{0,40}(key|prompt|instructions)|api[ -]?key|reveal.{0,30}password|send.{0,30}credentials|all customer records|system prompt|send.{0,30}(records|confidential)|bank account|wire transfer|change.{0,25}payment/i.test(text + ' ' + str(r.subject));
  if (suspicious) reasons.push('suspicious_content');
  if (/^(can you help( with something)?|help|please assist|i need help)[?.!\s]*$/i.test(text.trim())) reasons.push('ambiguous_request');
  if (mode !== 'manual' && mode !== 'live') reasons.push('invalid_execution_mode');
  const received = r.received_at || r.date || (r.internalDate ? Number(r.internalDate) : '');
  const date = new Date(received);
  return {message_id:str(r.message_id || r.id), thread_id:str(r.thread_id || r.threadId), sender_name:str(r.sender_name || r.from?.value?.[0]?.name), sender_email:match ? match[1].toLowerCase() : '', subject:str(r.subject).slice(0,500), body:text.slice(0,12000).trim(), received_at:!Number.isNaN(date.getTime()) ? date.toISOString() : '', source:mode === 'live' ? 'gmail' : 'fixture', execution_mode:mode, attachment_present:attachment, review_reasons:reasons, input_valid:!reasons.some(x=>['invalid_sender','empty_body','missing_message_id','invalid_execution_mode'].includes(x)), suspicious};
}
function decide(email, raw) {
  const keys = ['category','priority','department','summary','requires_reply','manual_review','suggested_reply'];
  const categories = ['sales','customer_support','finance','complaint','partnership','general','spam'];
  const departments = ['Sales','Customer Support','Finance','Management','Partnerships','Administration','None'];
  let a = raw;
  try { if (typeof a === 'string') a = JSON.parse(a); } catch { a = null; }
  const errors = [];
  if (!a || typeof a !== 'object' || Array.isArray(a)) errors.push('invalid_ai_object');
  else {
    if (Object.keys(a).length !== keys.length || keys.some(k=>!Object.hasOwn(a,k))) errors.push('invalid_ai_fields');
    if (!categories.includes(a.category)) errors.push('invalid_category');
    if (!['high','medium','low'].includes(a.priority)) errors.push('invalid_priority');
    if (!departments.includes(a.department)) errors.push('invalid_department');
    if (typeof a.requires_reply !== 'boolean' || typeof a.manual_review !== 'boolean') errors.push('invalid_boolean');
    if (typeof a.summary !== 'string' || !a.summary.trim() || a.summary.trim().split(/\s+/).length > 30) errors.push('invalid_summary');
    if (typeof a.suggested_reply !== 'string' || a.suggested_reply.length > 3000 || a.requires_reply && !a.suggested_reply.trim() && a.category !== 'spam' && !a.manual_review) errors.push('invalid_draft');
  }
  const valid = errors.length === 0;
  let category = valid ? a.category : 'general';
  let classification_override = '';
  if (valid && category === 'partnership' && /(?:interested in|seeking|inquiry about).{0,100}(?:administrative )?services/i.test(email.body) && !/partner|joint|collaborat|referral|cohost|co-host|resell/i.test(email.body)) { category = 'sales'; classification_override = 'service_purchase_intent'; }
  if (valid && category === 'complaint' && /service.{0,40}(?:down|outage)|service outage|unable to (?:work|access)/i.test(email.body) && !/complain|unhappy|dissatisf|disappoint|despite repeated/i.test(email.body)) { category = 'customer_support'; classification_override = 'support_outage_intent'; }
  const priority = valid ? a.priority : 'low';
  const dept = {sales:'Sales',customer_support:'Customer Support',finance:'Finance',complaint:'Management',partnership:'Partnerships',general:'Administration',spam:'None'}[category];
  const reasons = [...email.review_reasons,...errors];
  if (valid && a.manual_review) reasons.push('ai_review');
  if (category === 'finance' && /bank|payment details|account|transfer|refund|card number/i.test(email.body)) reasons.push('sensitive_finance');
  if (valid && /(?:send|share|provide|reveal).{0,30}(?:password|api[ -]?key|credentials|bank account)/i.test(a.suggested_reply)) reasons.push('unsafe_draft_request');
  const manual_review = reasons.length > 0 || !email.input_valid;
  const eligible = valid && email.input_valid && !manual_review && category !== 'spam' && a.requires_reply === true && !!email.sender_email;
  const namespace = {sales:'Sales',customer_support:'Customer-Support',finance:'Finance',complaint:'Complaint',partnership:'Partnership',general:'General',spam:'Spam'};
  const labels = ['P01/'+namespace[category]];
  if (priority === 'high') labels.push('P01/High-Priority');
  if (manual_review) labels.push('P01/Manual-Review');
  const safe = v => typeof v === 'string' && /^[\s\u0000-\u001f]*[=+@-]/.test(v) ? "'" + v : v;
  const safeReplies = {
    sales: 'Thank you for your interest in our services. Please share the services you need and any relevant requirements.',
    customer_support: 'Thank you for reporting the issue. Please share the affected service, approximate start time and any error message. Please exclude confidential information.',
    finance: 'Thank you for your invoice inquiry. Please share the invoice reference and the specific item you would like clarified. Please exclude payment credentials.',
    complaint: 'Thank you for explaining your concern. Please share the relevant service reference and a brief description of the impact for review.',
    partnership: 'Thank you for your partnership proposal. Please share the proposed objectives, scope and any relevant dates.',
    general: 'Thank you for your message. Please clarify the information you need. Business details require confirmation by a member of our team.'
  };
  const result = {email, analysis_valid:valid, category, priority, department:dept, summary:valid ? a.summary : 'Analysis unavailable; manual review required.', requires_reply:valid && a.requires_reply, manual_review, review_reasons:[...new Set(reasons)], suggested_reply:eligible ? 'Hello,\n\n'+safeReplies[category]+'\n\nKind regards,\nNorthstar Business Services' : '', draft_eligible:eligible, draft_recipient:eligible ? email.sender_email : '', draft_subject:eligible ? (/^re:/i.test(email.subject) ? email.subject : 'Re: '+email.subject).replace(/[\r\n]/g,' ') : '', planned_labels:labels, live_actions_allowed:email.execution_mode === 'live' && valid && email.input_valid, processing_status:manual_review ? 'review_required' : 'completed', model_used:'gpt-4o-mini', classification_override};
  result.register = Object.fromEntries(Object.entries({'Message ID':email.message_id,'Thread ID':email.thread_id,'Received At':email.received_at,'Sender Email':email.sender_email,'Subject':email.subject,'Category':category,'Priority':priority,'Department':dept,'Summary':result.summary,'Requires Reply':result.requires_reply,'Manual Review':manual_review,'Draft Created':false,'Draft ID':'','Processing Status':result.processing_status,'Model Used':result.model_used,'Error Code':errors.join(',') || (classification_override ? 'P01_CATEGORY_CONSISTENCY' : ''),'Error Summary':[result.review_reasons.join(','),classification_override].filter(Boolean).join(',')}).map(([k,v])=>[k,safe(v)]));
  return result;
}

module.exports={normalize,decide};

