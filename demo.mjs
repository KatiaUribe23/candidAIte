import {companies,jobs,profiles,vocabulary,match,audit,extractSkills,normalize,learnedReview} from './demo-data.mjs';
const main = document.querySelector('main');
const notice = document.querySelector('#status');
const modes = ['Hybrid','Remote','On-site'];
const allJobs = [...jobs];
const applications = [];
const approved = {};
let selected = profiles[0], draft = {...selected}, privateText = '', fileGeneration = 0, activeVacancy = jobs[0].id, auditText = '', latestAudit = [], aiToken = 0;
let statusTimer;
const entity = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
const safe = value => String(value ?? '').replace(/[&<>"']/g, character => entity[character]);
const cash = value => new Intl.NumberFormat('en-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0}).format(value);
const tags = values => '<div class="tags">'+values.map(value=>'<span class="tag">'+safe(value)+'</span>').join('')+'</div>';
const companyFor = id => companies.find(company=>company.id===id);
const companyMark = company => '<span class="company-mark mark-'+safe(company.id)+'" aria-hidden="true"><i></i></span>';
const jobFor = id => allJobs.find(job=>job.id===id);
const options = (values,current) => values.map(value=>'<option'+(current===value?' selected':'')+'>'+safe(value)+'</option>').join('');
const setStatus = message => { clearTimeout(statusTimer); notice.textContent = message; statusTimer=setTimeout(()=>{notice.textContent=''},6500); };
const heading = (title,description) => '<div class="page"><h1>'+safe(title)+'</h1><p>'+safe(description)+'</p></div>';
const button = (label,action,value='',extra='') => '<button type="button" data-action="'+action+'" data-value="'+safe(value)+'" '+extra+'>'+safe(label)+'</button>';
const link = (label,target) => '<a class="button secondary" href="#'+safe(target)+'">'+safe(label)+'</a>';
const skillsOf = text => [...new Map(text.split(/[;,\n]/).map(value=>value.trim()).filter(Boolean).map(value=>[normalize(value),value])).values()].slice(0,20);
const pct = value => value===null?'Unavailable':value+'%';
function score(profile, job) {
  const result=match(profile,job);
  return '<div class="metric"><strong class="match">Mutual fit '+pct(result.mutual)+'</strong><div>Employer fit '+pct(result.employer)+' · Candidate fit '+pct(result.candidate)+'</div>'+
    (result.mutual===null?'':'<meter min="0" max="100" value="'+result.mutual+'" aria-label="Mutual fit"></meter>')+
    '<div class="muted detail">Matched: '+safe(result.matched.join(', ')||'None')+'<br>Missing: '+safe(result.missing.join(', ')||'None')+'<br>Modality '+(result.mode?'meets':'does not meet')+' preference · Salary '+(result.salary?'meets':'is below')+' minimum</div></div>';
}
function jobCard(job,profile) {
  const company=companyFor(job.company);
  return '<article class="card job-card"><div class="row">'+companyMark(company)+'<span>'+safe(company.name)+'<br><span class="muted detail">'+safe(company.place)+'</span></span></div><h2>'+safe(job.title)+'</h2><p>'+safe(job.description)+'</p>'+tags([job.mode,cash(job.salary)+' MXN / mo',...job.skills])+
    (profile?score(profile,job):'')+'<div class="actions">'+link('View role','job/'+job.id)+'</div></article>';
}
function explore() {
  const profile=selected && approved[selected.id];
  return '<section class="hero"><div class="hero-content"><p class="hero-kicker">Beyond bias. Towards talent.</p><h1>Find work that <em>fits both sides.</em></h1><p>Explore opportunities through demonstrated skills, working preferences, and the evidence people choose to share.</p><div class="actions">'+link('Explore companies','companies')+link('Try candidate review','candidate')+'</div></div><div class="hero-media"><img src="./studio-team.webp" alt="Colleagues collaborating around a table in a design studio" fetchpriority="high"><a class="hero-guide" href="#guide">How the demo works</a></div></section>'+
  '<div class="layout"><aside class="card"><h2>Filter jobs</h2><label for="search">Title, skill or company</label><input id="search" type="search"><label for="modeFilter">Work modality</label><select id="modeFilter">'+options(['All',...modes],'All')+'</select><p class="muted detail">All companies and vacancies are fictional.</p></aside><section><h2 id="jobCount">Open roles</h2><div class="cards" id="results">'+allJobs.map(job=>jobCard(job,profile)).join('')+'</div></section></div>';
}
function companyPage(id) {
  const company=companyFor(id);
  if (company) return '<section class="company-banner banner-'+safe(company.id)+'">'+companyMark(company)+heading(company.name,company.description)+tags([company.sector,company.place,'Fictional company'])+'</section><div class="cards">'+allJobs.filter(job=>job.company===id).map(job=>jobCard(job)).join('')+'</div>';
  return '<section class="directory-intro"><div>'+heading('Company directory','Explore fictional employers and the roles they offer.')+'</div><img src="./research-studio.webp" alt="A bright research studio with desks and tall windows"></section><div class="cards company-grid">'+companies.map(item=>'<article class="card company-card banner-'+safe(item.id)+'"><div class="company-cover">'+companyMark(item)+'</div><div class="company-body"><h2>'+safe(item.name)+'</h2>'+tags([item.sector,item.place])+'<p>'+safe(item.description)+'</p>'+link('Company profile','company/'+item.id)+'</div></article>').join('')+'</div>';
}
function jobPage(id) {
  const job=jobFor(id);
  if (!job) return heading('Role unavailable','Return to Explore Jobs to find another opening.');
  const profile=selected && approved[selected.id], company=companyFor(job.company);
  const exists=selected && applications.some(application=>application.job===id && application.profile===selected.id);
  return '<div class="role-heading">'+companyMark(company)+heading(job.title,company.name+' · '+company.place)+'</div>'+'<div class="split"><section class="card"><h2>About this role</h2><p>'+safe(job.description)+'</p>'+tags([job.mode,cash(job.salary)+' MXN / mo'])+'<h3>Essential skills</h3>'+tags(job.skills)+link('Company profile','company/'+company.id)+'</section><section class="card"><h2>Your application</h2>'+
    (profile?score(profile,job)+(exists?'<p>Application submitted.</p>':button('Submit demo application','apply',id)):'<p>Approve a fictional profile to apply in the classroom simulation.</p>'+link('Open candidate desk','candidate'))+'</section></div>';
}
function candidatePage() {
  const draftIsPrivate=!selected;
  const copy=selected && approved[selected.id];
  const submitted=selected?applications.filter(item=>item.profile===selected.id):[];
  const recommendations=copy?[...allJobs].sort((a,b)=>(match(copy,b).mutual??-1)-(match(copy,a).mutual??-1)).slice(0,3):[];
  return heading('Candidate desk','Prepare an anonymous profile, choose what is shared, and track demo applications.')+'<div class="layout"><aside class="stack"><section class="card"><h2>Fictional candidates</h2><label for="profile">Choose a demo persona</label><select id="profile">'+profiles.map(item=>'<option value="'+item.id+'"'+(selected?.id===item.id?' selected':'')+'>'+safe(item.label+' · '+item.path)+'</option>').join('')+'<option value="private"'+(draftIsPrivate?' selected':'')+'>Private CV workspace</option></select><div class="actions">'+button('Clear private CV','clear','', 'class="secondary"')+'</div></section><section class="card"><h2>Read a private CV</h2><p>PDF with selectable text, DOCX, or plain text. The file stays in this tab. Private CV data is excluded from the employer and application simulation.</p><label for="cv">Open a local file</label><input type="file" id="cv" accept=".pdf,.docx,.txt"><label for="privateText">Or paste CV text</label><textarea id="privateText" maxlength="40000">'+safe(privateText)+'</textarea>'+button('Review private text','parse')+'</section></aside>'+
  '<div class="stack"><form id="profileForm" class="card"><h2>'+ (draftIsPrivate?'Private review':'Anonymous profile review')+'</h2><p>'+(draftIsPrivate?'Only recognized skills are suggested. Use the editor to correct the draft. This workspace stays private.':'Only the approved profile enters the demo. Names and schools from the selected persona are excluded. Keep identifying details out of the editable fields.')+'</p><label for="skills">Skills, separated by commas</label><input id="skills" maxlength="300" value="'+safe(draft.skills.join(', '))+'"><label for="evidence">Job-relevant evidence</label><textarea id="evidence" maxlength="450">'+safe(draft.evidence)+'</textarea><label for="preferred">Preferred modality</label><select id="preferred">'+options([...modes,'Any'],draft.mode)+'</select><label for="minimum">Minimum monthly salary, MXN</label><input id="minimum" type="number" min="0" max="9999999" required value="'+safe(draft.minimum)+'"><div class="actions"><button>'+ (draftIsPrivate?'Save private review':'Approve demo profile')+'</button>'+(copy?button('Withdraw profile','withdraw','', 'class="secondary"'):'')+'</div></form>'+
  (copy?'<section class="card"><h2>Employer preview · '+safe(copy.id)+'</h2>'+tags(copy.skills)+'<p>'+safe(copy.evidence)+'</p></section>':'')+
  (recommendations.length?'<section><h2>Recommended jobs</h2><div class="cards">'+recommendations.map(job=>jobCard(job,copy)).join('')+'</div></section>':'')+
  '<section class="card"><h2>My demo applications</h2>'+(submitted.length?'<ul>'+submitted.map(item=>'<li>'+safe(jobFor(item.job).title+' · '+item.status)+'</li>').join('')+'</ul>':'<p>No applications for this persona.</p>')+'</section></div></div>';
}
function employerPage() {
  const job=jobFor(activeVacancy);
  const incoming=applications.filter(item=>item.job===activeVacancy && approved[item.profile]);
  const talent=Object.values(approved).map(profile=>({profile,score:match(profile,job)})).sort((a,b)=>(b.score.employer??-1)-(a.score.employer??-1));
  return heading('Employer desk','Audit a vacancy and compare approved fictional talent using job-relevant evidence.')+
    '<div class="split"><form id="vacancyForm" class="card"><h2>Create a demo vacancy</h2><label for="org">Company</label><select id="org">'+companies.map(org=>'<option value="'+org.id+'">'+safe(org.name)+'</option>').join('')+'</select><label for="title">Job title</label><input id="title" required maxlength="100"><label for="desc">Job description</label><textarea id="desc" required maxlength="3000">'+safe(auditText)+'</textarea><label for="requirements">Essential skills, separated by commas</label><input id="requirements" required maxlength="300"><label for="offered">Modality</label><select id="offered">'+options(modes,'Hybrid')+'</select><label for="salary">Monthly salary, MXN</label><input id="salary" required type="number" min="0" max="9999999"><div class="actions">'+button('Use audit example','preset','', 'class="secondary"')+button('Run wording audit','audit')+'<button>Post demo vacancy</button></div></form>'+
    '<div class="stack"><section class="card"><h2>Wording audit</h2><p>Review suggestions in context. The audit never changes the vacancy automatically.</p><div id="findings">'+findingsMarkup()+'</div><div class="actions">'+button('Ask on-device AI about the example','ai','', 'class="secondary"')+'</div><p id="aiResult" class="detail" aria-live="polite"></p></section>'+
    '<section class="card"><h2>Application pipeline</h2><label for="vacancy">Vacancy to review</label><select id="vacancy">'+allJobs.map(item=>'<option value="'+item.id+'"'+(item.id===activeVacancy?' selected':'')+'>'+safe(item.title)+'</option>').join('')+'</select>'+
    (incoming.length?incoming.map(item=>'<div class="actions"><strong>'+safe(item.profile+' · '+item.status)+'</strong>'+button('Mark under review','review',item.profile,item.status==='Under review'?'disabled':'')+'</div>').join(''):'<p>No active applications for this role.</p>')+'</section></div></div>'+
    '<section class="card" style="margin-top:1rem"><h2>Anonymous talent comparison</h2><p>Only profiles approved in this session appear here.</p><div class="table"><table><thead><tr><th scope="col">Profile</th><th scope="col">Evidence</th><th scope="col">Compatibility</th></tr></thead><tbody>'+talent.map(({profile})=>'<tr><th scope="row">'+safe(profile.id)+tags(profile.skills)+'</th><td>'+safe(profile.evidence)+'</td><td>'+score(profile,job)+'</td></tr>').join('')+'</tbody></table></div>'+(talent.length?'':'<p>Approve a persona in Candidate Desk to start comparing.</p>')+'</section>';
}
const example = 'We need young, energetic applicants from a prestigious university. Native English speaker and male candidates preferred.';
function findingsMarkup() {
  if(!auditText.trim()) return '<p>Enter a vacancy or load the example.</p>';
  const learned = learnedReview(auditText);
  const rules = latestAudit.length?'<ul>'+latestAudit.map(item=>'<li><strong>'+safe(item.phrase)+'</strong> · '+safe(item.reason)+'. '+safe(item.suggestion)+'</li>').join('')+'</ul>':'<p>No phrases matched the four demo rules. Review the posting manually.</p>';
  return rules + '<h3>Learned wording check</h3>' + (learned.length
    ? '<p>A model trained on fictional examples marked these sentences for human review:</p><ul>'+learned.map(sentence=>'<li>'+safe(sentence)+'</li>').join('')+'</ul>'
    : '<p>The classifier found no sentences to flag. It uses a small fictional training set and can miss problematic language.</p>');
}
function guide() {
  return heading('How CandidAIte works','A classroom demonstration of candidate control, job relevance and human review.')+
  '<div class="cards"><section class="card"><h2>Prepare a profile</h2><p>Choose a fictional candidate, review the skills and evidence, and approve the employer preview. A real CV can be read in a separate private workspace.</p>'+link('Candidate desk','candidate')+'</section>'+
  '<section class="card"><h2>Explore and apply</h2><p>Browse companies, see the criteria for a role, and apply with the approved fictional profile. Track changes in Candidate Desk.</p>'+link('Find a role','jobs')+'</section>'+
  '<section class="card"><h2>Review talent</h2><p>Audit wording, compare anonymous evidence, then move a demo application to human review.</p>'+link('Employer desk','employer')+'</section></div>'+
  '<div class="split" style="margin-top:1rem"><section class="card"><h2>Ethics &amp; transparency</h2><ul><li><strong>Hide:</strong> names, schools, photos, age, addresses, and contact information from initial comparison.</li><li><strong>Keep:</strong> job-relevant skills, projects and justified qualifications.</li><li><strong>Review:</strong> free text and credentials that may identify a person or reveal irrelevant information.</li></ul><p>A rights-based perspective supports consent and control. A Kantian duty to treat people as ends supports review and explanations. Test those commitments by changing only the identity cues in two otherwise equivalent CVs.</p><p><a href="https://github.com/KatiaUribe23/candidAIte/blob/main/docs/cv-screening-policy.md">Evidence and CV screening policy</a></p></section>'+
  '<section class="card"><h2>Rules, scores, and AI</h2><p>Employer fit is the percentage of essential skills demonstrated. Candidate fit assigns half the score to the chosen modality and half to the salary minimum. Mutual fit is their geometric mean. Missing skills are explained and no score rejects a candidate.</p><p>The wording audit uses four explicit rules and a separate local text classifier trained on fictional examples. On supported Chrome devices, the optional Gemini Nano action analyzes the built-in fictional vacancy. Private documents, applicant data, and scores are outside that AI action.</p><p>Session data clears on reload. The prototype has no real job submissions or hiring actions.</p></section></div>';
}
function render() {
  const [area,id]=(location.hash.slice(1)||'jobs').split('/');
  const pages={jobs:explore,companies:companyPage,company:()=>companyPage(id),job:()=>jobPage(id),candidate:candidatePage,employer:employerPage,guide};
  main.innerHTML=(pages[area]||explore)();
  const navArea=area==='company'?'companies':area==='job'?'jobs':area;
  document.querySelectorAll('nav a').forEach(anchor=>anchor.hash==='#'+navArea?anchor.setAttribute('aria-current','page'):anchor.removeAttribute('aria-current'));
}
function privateDraft(text) {
  selected=null;
  privateText=text.slice(0,40000);
  draft={skills:extractSkills(privateText),evidence:'',mode:'Any',minimum:0};
  render();
  setStatus(draft.skills.length?'Skills suggested. Review them privately.':'No known skills detected. Add your own in the private editor.');
}
async function readFile(file) {
  if (file.size>8*1024*1024) throw Error('Choose a file smaller than 8 MB.');
  const suffix=file.name.split('.').pop().toLowerCase();
  if(suffix==='txt') return (await file.text()).slice(0,40000);
  if(suffix==='docx') {
    const {default: mammoth}=await import('https://esm.sh/mammoth@1.11.0/mammoth.browser?bundle');
    return (await mammoth.extractRawText({arrayBuffer:await file.arrayBuffer()})).value;
  }
  if(suffix!=='pdf') throw Error('Choose a PDF, DOCX, or TXT file.');
  const pdf=await import('https://cdn.jsdelivr.net/npm/pdfjs-dist@5.4.624/build/pdf.mjs');
  pdf.GlobalWorkerOptions.workerSrc='https://cdn.jsdelivr.net/npm/pdfjs-dist@5.4.624/build/pdf.worker.mjs';
  const loading=pdf.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,enableXfa:false,useWasm:false});
  try {
    const document=await loading.promise, pages=[];
    if(document.numPages>20) throw Error('Choose a PDF with up to 20 pages.');
    for(let page=1;page<=document.numPages;page++) {
      const content=await (await document.getPage(page)).getTextContent();
      pages.push(content.items.map(item=>item.str||'').join(' '));
    }
    return pages.join('\n');
  } finally {await loading.destroy();}
}
async function runAI() {
  const result=document.querySelector('#aiResult');
  const token=++aiToken;
  let session;
  try {
    const model=globalThis.LanguageModel;
    if(!model || await model.availability()==='unavailable') throw Error('On-device AI is unavailable on this browser or device. The wording rules still work.');
    result.textContent='Preparing the on-device model…';
    session=await model.create();
    result.textContent='Reviewing the fictional example…';
    const answer=await session.prompt('Analyze this fictional job advertisement for potentially exclusionary wording. Cite exact phrases, briefly explain each concern, and suggest a job-relevant rewrite. Do not make hiring decisions or legal claims. Keep it under 140 words. Advertisement: '+example);
    if(token===aiToken && result.isConnected) result.textContent=answer;
  } catch(error) {
    if(result.isConnected) result.textContent=error.message||'On-device AI could not finish. The wording rules still work.';
  } finally {session?.destroy();}
}
main.addEventListener('input',event=>{
  if(!['search','modeFilter'].includes(event.target.id)) return;
  const term=normalize(document.querySelector('#search').value), mode=document.querySelector('#modeFilter').value;
  const results=allJobs.filter(job=>(mode==='All'||mode===job.mode)&&normalize([job.title,companyFor(job.company).name,...job.skills].join(' ')).includes(term));
  document.querySelector('#jobCount').textContent=results.length+' open '+(results.length===1?'role':'roles');
  document.querySelector('#results').innerHTML=results.map(job=>jobCard(job,selected&&approved[selected.id])).join('')||'<p>No roles match those filters.</p>';
});
main.addEventListener('change',async event=>{
  const {id,value,files}=event.target;
  if(id==='profile'){
    fileGeneration++;
    selected=profiles.find(item=>item.id===value)||null;
    draft=selected?{...(approved[selected.id]||selected)}:{skills:extractSkills(privateText),evidence:'',mode:'Any',minimum:0};
    return render();
  }
  if(id==='vacancy'){activeVacancy=value;return render();}
  if(id!=='cv'||!files?.[0]) return;
  const generation=++fileGeneration;
  setStatus('Reading the local file…');
  try {
    const text=await readFile(files[0]);
    if(generation!==fileGeneration) return;
    if(!text.trim()) throw Error('No readable text found. Paste text from a scanned CV or choose a text-based file.');
    privateDraft(text);
  } catch(error){if(generation===fileGeneration) setStatus(error.message+' You can still paste CV text.');}
});
main.addEventListener('submit',event=>{
  event.preventDefault();
  const field=id=>document.querySelector('#'+id).value;
  if(event.target.id==='profileForm'){
    draft={skills:skillsOf(field('skills')),evidence:field('evidence').trim(),mode:field('preferred'),minimum:Number(field('minimum'))};
    if(selected){
      if(!draft.skills.length||!draft.evidence) return setStatus('Add a skill and a short evidence statement before approving.');
      approved[selected.id]={id:selected.id,...draft};
    }
    render();setStatus(selected?'Fictional profile approved.':'Private review saved in this tab.');
  }
  if(event.target.id==='vacancyForm'){
    const skills=skillsOf(field('requirements'));
    if(!skills.length||!field('title').trim()||!field('desc').trim()) return setStatus('Enter a title, description, and at least one essential skill.');
    activeVacancy='custom-'+(allJobs.length+1);
    const description=field('desc').trim();
    auditText=description;latestAudit=audit(description);
    allJobs.push({id:activeVacancy,company:field('org'),title:field('title').trim(),description,mode:field('offered'),salary:Number(field('salary')),skills});
    render();setStatus('Fictional vacancy added to the job catalog.');
  }
});
main.addEventListener('click',event=>{
  const control=event.target.closest('button[data-action]');
  if(!control)return;
  const {action,value}=control.dataset;
  if(action==='parse'){fileGeneration++;const text=document.querySelector('#privateText').value;if(!text.trim())return setStatus('Paste text to review it.');return privateDraft(text);}
  if(action==='clear'){fileGeneration++;privateText='';if(!selected)draft={skills:[],evidence:'',mode:'Any',minimum:0};render();return setStatus('Private CV cleared.');}
  if(action==='withdraw'){
    delete approved[selected.id];for(let i=applications.length-1;i>=0;i--)if(applications[i].profile===selected.id)applications.splice(i,1);
    render();return setStatus('Profile and its demo applications withdrawn.');
  }
  if(action==='apply'){
    if(!selected||!approved[selected.id]||!jobFor(value)||applications.some(item=>item.job===value&&item.profile===selected.id))return;
    applications.push({job:value,profile:selected.id,status:'Submitted'});render();return setStatus('Demo application submitted.');
  }
  if(action==='review'){
    const item=applications.find(item=>item.job===activeVacancy&&item.profile===value&&approved[value]);
    if(item)item.status='Under review';
    render();return setStatus('Application status updated.');
  }
  if(action==='ai')return runAI();
  if(action==='preset'||action==='audit'){
    const desc=document.querySelector('#desc');
    if(action==='preset')desc.value=example;
    auditText=desc.value;latestAudit=audit(auditText);
    document.querySelector('#findings').innerHTML=findingsMarkup();
    setStatus('Wording audit updated.');
  }
});
window.addEventListener('hashchange',()=>{
  if(location.hash==='#main') return;
  render();main.focus();window.scrollTo(0,0);
});
render();