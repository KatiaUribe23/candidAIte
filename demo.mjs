import {sampleCvs,employerProjection} from './cv-preview.mjs?v=1';
import {companyNews,createSocialState,startGuide} from './social-extras.mjs?v=chat-agent';
import {companies,jobs,projects,roleDetails,profiles,vocabulary,match,audit,extractSkills,normalize,learnedReview} from './demo-data.mjs';
const main = document.querySelector('main');
const notice = document.querySelector('#status');
const modes = ['Hybrid','Remote','On-site'];
const allJobs = [...jobs, ...projects].map(job=>({...job,...roleDetails[job.id]}));
const workPreferences = new Map();
const preferenceKey = () => selected?.id || 'private';
const opportunityFilters = {search:'', mode:'All', kind:'All'};
const savedOpportunities = new Set();
let featuredOpportunity = allJobs[0].id;
const applications = [];
const inboxes = new Map();
const alertPreferences = new Map();
const engagements = [{job:'j2',profile:'C-061',completed:['Welcome briefing']}];
let workforceCompany = 'orbit';
const approved = {};
let selected = profiles[0], draft = {...selected}, privateText = '', fileGeneration = 0, activeVacancy = jobs[0].id, auditText = '', auditInput = '', latestAudit = [], aiToken = 0;
let statusTimer;
const entity = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
const safe = value => String(value ?? '').replace(/[&<>"']/g, character => entity[character]);
const cash = value => new Intl.NumberFormat('en-MX',{maximumFractionDigits:0}).format(value);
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
function fitBar(label, value) {
  const level=value===null?'unavailable':value>=85?'high':value>=50?'medium':'low';
  const caption=value===100?(label==='Skill overlap'?'All skills overlap':'Perfect match'):{high:'High fit',medium:'Medium fit',low:'Low fit',unavailable:'Unavailable'}[level];
  return '<div class="fit-row fit-'+level+'"><div class="fit-label"><strong>'+label+'</strong><span>'+pct(value)+(value===null?'':' · '+caption)+'</span></div>'+
    (value===null?'':'<meter min="0" max="100" low="50" high="85" optimum="100" value="'+value+'" aria-label="'+label+'" aria-valuetext="'+value+' percent, '+caption+'"></meter>')+'</div>';
}
function score(profile, job) {
  const result=match(profile,job);
  return '<div class="metric fit-panel">'+fitBar('Mutual fit',result.mutual)+fitBar('Employer fit',result.employer)+fitBar('Candidate fit',result.candidate)+
    '<div class="muted detail">Matched: '+safe(result.matched.join(', ')||'None')+'<br>Missing: '+safe(result.missing.join(', ')||'None')+'<br>Modality '+(result.mode?'meets':'does not meet')+' preference · Compensation '+(result.salary?'meets':'is below')+' minimum</div></div>';
}
function jobCard(job,profile) {
  const company=companyFor(job.company);
  return '<article class="card job-card '+(isProject(job)?'project-post':'job-post')+'"><div class="row">'+companyMark(company)+'<span>'+safe(company.name)+'<br><span class="muted detail">'+safe(company.place)+'</span></span>'+kindBadge(job)+'</div><h2>'+safe(job.title)+'</h2><p>'+safe(job.description)+'</p>'+tags([job.mode,payOf(job),...job.skills])+
    (profile?score(profile,job):'')+'<div class="actions">'+link(isProject(job)?'View project':'View job','job/'+job.id)+'</div></article>';
}
const isProject = job => Boolean(job.duration);
const typeOf = job => isProject(job) ? 'Project' : 'Job offer';
const kindBadge = job => '<span class="post-kind '+(isProject(job)?'project-kind':'job-kind')+'">'+(isProject(job)?'Fixed-term project':'Job offer')+'</span>';
const payOf = job => cash(job.salary) + (isProject(job) ? ' MXN monthly equivalent' : ' MXN per month');
function filteredOpportunities() {
  const {search, mode, kind} = opportunityFilters;
  return allJobs.filter(job => (mode === 'All' || mode === job.mode) &&
    (kind === 'All' || (kind === 'Saved' ? savedOpportunities.has(job.id) : kind === typeOf(job))) &&
    normalize([job.title, job.description, job.deliverable, job.skills.join(' '), companyFor(job.company).name].join(' ')).includes(normalize(search)));
}
function opportunityPost(job) {
  const company = companyFor(job.company);
  return '<article class="opportunity-post '+(isProject(job)?'project-post':'job-post')+(job.id===featuredOpportunity?' active':'')+'"><div class="post-company">'+companyMark(company)+'<div><strong>'+safe(company.name)+'</strong><span>'+safe(company.sector+' · '+company.place)+'</span></div>'+kindBadge(job)+'</div>'+
    '<h3>'+safe(job.title)+'</h3><p>'+safe(job.description)+'</p><div class="post-meta">'+safe([job.mode,isProject(job)?job.duration:payOf(job)].join(' · '))+'</div>'+
    '<div class="actions">'+button('Preview '+(isProject(job)?'project':'job'),'preview',job.id,'class="secondary" aria-pressed="'+(job.id===featuredOpportunity)+'"')+
    button(savedOpportunities.has(job.id)?'Saved':'Save','save',job.id,'class="quiet" aria-label="'+(savedOpportunities.has(job.id)?'Unsave ':'Save ')+safe(job.title)+'"')+'</div></article>';
}
function factList(entries) {
  return '<dl class="opportunity-facts">'+entries.filter(([,value])=>value).map(([label,value])=>'<div><dt>'+safe(label)+'</dt><dd>'+safe(value)+'</dd></div>').join('')+'</dl>';
}
function roleSections(job,compact=false) {
  const content=[
    ['What you will do',job.responsibilities],
    ['Minimum requirements',job.requirements],
    ['Preferred experience',job.preferred],
    [isProject(job)?'Project support':'Benefits',job.benefits],
    ['Selection process',job.interview]
  ];
  return '<div class="role-sections">'+content.filter(([,items])=>items?.length).map(([title,items])=>{
    const list='<ul>'+items.map(item=>'<li>'+safe(item)+'</li>').join('')+'</ul>';
    return compact?'<details'+(title==='Minimum requirements'?' open':'')+'><summary>'+safe(title)+'</summary>'+list+'</details>':'<section><h3>'+safe(title)+'</h3>'+list+'</section>';
  }).join('')+'</div>';
}
function opportunityPreview(job) {
  if (!job) return '<div class="preview-empty"><h2>No opportunities here</h2><p>Try a different filter or save a posting to revisit it.</p></div>';
  const company=companyFor(job.company), profile=selected&&approved[selected.id];
  return '<div class="opportunity-cover banner-'+safe(company.id)+'">'+companyMark(company)+kindBadge(job)+'</div><div class="opportunity-body">'+
    '<p class="preview-eyebrow">'+safe(company.name+' · '+company.place)+'</p><h2>'+safe(job.title)+'</h2><p>'+safe(job.description)+'</p>'+
    factList([['Team',job.team],['Engagement',job.engagement],['Work modality',job.mode],[isProject(job)?'Stipend':'Compensation',payOf(job)],['Schedule',job.schedule],['Timeline',job.duration]])+
    (isProject(job)?'<h3>Expected deliverable</h3><p>'+safe(job.deliverable)+'</p>':'')+
    '<h3>Essential skills</h3>'+tags(job.skills)+roleSections(job,true)+(profile?score(profile,job):'')+
    '<div class="actions">'+link(isProject(job)?'Open project & apply':'Open job & apply','job/'+job.id)+link('Company profile','company/'+company.id)+'</div></div>';
}
function opportunityPanels() {
  const matches=filteredOpportunities();
  if (!matches.some(job=>job.id===featuredOpportunity)) featuredOpportunity=matches[0]?.id;
  return {matches,preview:matches.find(job=>job.id===featuredOpportunity)};
}
function refreshOpportunities(focusAction,focusValue) {
  const {matches,preview}=opportunityPanels();
  document.querySelector('#jobCount').textContent=matches.length+' '+(opportunityFilters.kind==='All'?'open '+(matches.length===1?'opportunity':'opportunities'):(matches.length===1?'result':'results'));
  document.querySelector('#results').innerHTML=matches.map(opportunityPost).join('')||'<p class="result-empty">No postings match those filters.</p>';
  document.querySelector('#opportunityPreview').innerHTML=opportunityPreview(preview);
  document.querySelectorAll('[data-action="kind"]').forEach(control=>control.setAttribute('aria-pressed',String(control.dataset.value===opportunityFilters.kind)));
  if (focusAction) [...main.querySelectorAll('[data-action="'+focusAction+'"]')].find(control=>control.dataset.value===focusValue)?.focus();
}
function searchFromHero(term) {
  opportunityFilters.search=term;
  opportunityFilters.mode='All';
  opportunityFilters.kind='All';
  document.querySelector('#search').value=term;
  document.querySelector('#heroSearch').value=term;
  document.querySelector('#modeFilter').value='All';
  refreshOpportunities();
  document.querySelector('#opportunitySearch').scrollIntoView({block:'start'});
  document.querySelector('#search').focus({preventScroll:true});
}
function explore() {
  const {matches,preview}=opportunityPanels();
  const featured=allJobs[0];
  return '<section class="hero opportunity-hero visual-hero"><div class="hero-content"><p class="hero-kicker">Beyond bias. Towards talent.</p><h1>Find work that <em>fits both sides.</em></h1><p>Discover jobs and projects through the skills you can show and the way you want to work.</p>'+
    '<form id="heroSearchForm" class="hero-search"><label for="heroSearch">Search jobs and projects</label><div><input id="heroSearch" type="search" placeholder="Try a skill, role, or company" value="'+safe(opportunityFilters.search)+'"><button>Search</button></div></form>'+
    '<div class="hero-topics" aria-label="Examples to search">'+['Prototyping','Python','Accessibility'].map(skill=>button(skill,'hero-topic',skill)).join('')+'</div></div></section>'+
  '<section class="home-spotlight"><div><h2>Discover opportunities in the community</h2><p>Explore illustrated posts from fictional companies and anonymous calls for collaborators.</p><div class="actions">'+link('See all flyers','community')+link('Company directory','companies')+'</div></div><div class="hero-media featured-flyer">'+socialFlyer({...featured,kind:typeOf(featured),organization:true})+'<a class="featured-flyer-link" href="#job/'+safe(featured.id)+'">View featured job <span>· '+safe(featured.title)+'</span></a></div></section>'+

  '<section class="discovery" id="opportunitySearch" tabindex="-1"><div class="discovery-heading"><div><h2>Opportunity feed</h2><p>Job offers describe an employment role. Fixed-term projects specify a timeline and deliverable.</p></div><span class="demo">'+companies.length+' demo companies</span></div><div class="discovery-controls"><div class="feed-switch" aria-label="Opportunity type">'+['All','Job offer','Project','Saved'].map(kind=>button({All:'All opportunities','Job offer':'Jobs',Project:'Projects',Saved:'Saved'}[kind],'kind',kind,'aria-pressed="'+(kind===opportunityFilters.kind)+'"')).join('')+'</div><div class="feed-filters"><div><label for="search">Search by title, skill or company</label><input id="search" type="search" placeholder="Search opportunities" value="'+safe(opportunityFilters.search)+'"></div><div><label for="modeFilter">Work modality</label><select id="modeFilter">'+options(['All',...modes],opportunityFilters.mode)+'</select></div></div></div>'+
  '<div class="feed-layout"><section class="feed-results"><h3 id="jobCount" aria-live="polite">'+matches.length+' '+(opportunityFilters.kind==='All'?'open opportunities':'results')+'</h3><div id="results">'+(matches.map(opportunityPost).join('')||'<p class="result-empty">No postings match those filters.</p>')+'</div></section><section class="opportunity-preview" id="opportunityPreview" tabindex="-1" aria-label="Selected opportunity">'+opportunityPreview(preview)+'</section></div></section>';
}
const companyIdents={
  orbit:'Robotics · Built to move',
  canopy:'Climate technology · Energy in focus',
  harbor:'Product design · Make room for everyone',
  field:'Health technology · Care in sync'
};
function companyIdentity(company) {
  return '<div class="company-identity">'+companyMark(company)+'<div><div class="company-wordmark">'+safe(company.name)+'</div><div class="company-identity-mark">'+safe(companyIdents[company.id])+'</div></div></div>';
}
function companyPage(id) {
  const company=companyFor(id);
  if (company) return '<section class="company-banner banner-'+safe(company.id)+'">'+companyIdentity(company)+heading(company.name,company.description)+tags([company.sector,company.place,'Fictional company'])+'</section><div class="cards">'+allJobs.filter(job=>job.company===id).map(job=>jobCard(job)).join('')+'</div>';
  return '<section class="directory-intro"><div>'+heading('Company directory','Explore fictional employers and the roles they offer.')+'</div><img src="./research-studio.webp" alt="A bright research studio with desks and tall windows"></section><div class="cards company-grid">'+companies.map(item=>'<article class="card company-card banner-'+safe(item.id)+'"><div class="company-cover">'+companyIdentity(item)+'</div><div class="company-body"><h2>'+safe(item.name)+'</h2>'+tags([item.sector,item.place])+'<p>'+safe(item.description)+'</p>'+link('Company profile','company/'+item.id)+'</div></article>').join('')+'</div>';
}
const peerPosts = [
  {id:'peer-1', author:'Peer 104',kind:'Project',title:'Build a low-cost greenhouse monitor',description:'Looking for collaborators to prototype an open-source humidity monitor. We will document wiring, thresholds, and the test procedure.',skills:['Arduino','Python','Prototyping'],commitment:'4 weeks · 3 hours/week'},
  {id:'peer-2', author:'Peer 218',kind:'Community',title:'Accessible Frontend Lab',description:'A weekly peer group for testing keyboard navigation and sharing accessibility work samples.',skills:['Accessibility','JavaScript','Git'],commitment:'Weekly · 1 hour'},
  {id:'peer-3', author:'Peer 053',kind:'Community',title:'Open Energy Data Circle',description:'Practice visualizing public energy datasets and compare approaches to missing records.',skills:['SQL','Python','Data visualization'],commitment:'Every other week · 90 minutes'}
];
const communityFilters = {kind:'All', search:'', sort:'Recent'};
const interested = new Map();
const social = createSocialState();
const groupMembers = new Map();
const groupMessages = new Map([
  ['peer-2',[{author:'Peer 218',text:'Bring one keyboard-navigation issue you have seen. We will compare fixes and document the trade-offs.'}]],
  ['peer-3',[{author:'Peer 053',text:'For the first session, pick a public data set and note one metric you would like to visualize.'}]]
]);
const participantKey = () => selected?.id || 'guest';
const hasInterest = id => interested.get(participantKey())?.has(id);
function communityMatches(post,profile) {
  return post.skills.filter(skill=>profile.skills.some(value=>normalize(value)===normalize(skill))).length;
}
function communityFit(post,profile) {
  if(!profile||!post.skills.length)return null;
  return Math.round(100*communityMatches(post,profile)/post.skills.length);
}
const flyerHeadlines={
  j1:['DESIGN WHAT MOVES','Mechanical Design Associate'],
  j2:['TEST WHAT MOVES','Robotics Test Technician'],
  j3:['MAKE ENERGY VISIBLE','Junior Data Analyst'],
  p1:['DESIGN. BUILD. TEST.','Robotic Gripper Test Sprint'],
  p2:['TURN DATA INTO INSIGHT','Campus Energy Dashboard'],
  'peer-1':['BUILD IT TOGETHER','Low-cost greenhouse monitor'],
  'peer-2':['DESIGN FOR EVERYONE','Accessible Frontend Lab'],
  'peer-3':['FOLLOW THE DATA','Open Energy Data Circle']
};
const flyerLayouts={
  j1:'cinema',j2:'blueprint',j3:'editorial',j4:'cover',j5:'ticket',j6:'editorial',
  p1:'blueprint',p2:'cover',p3:'editorial',p4:'ticket',
  'peer-1':'blueprint','peer-2':'circle','peer-3':'ticket'
};
function socialFlyer(post) {
  const organization=post.organization;
  const theme=organization?post.company:post.kind==='Community'?'circle':'makers';
  const layout=flyerLayouts[post.id]||(post.kind==='Community'?'circle':post.kind==='Project'?'blueprint':'editorial');
  const category=post.kind==='Community'?'Community invitation':post.kind==='Project'?'Open project call':'Hiring announcement';
  const [headline,subtitle]=flyerHeadlines[post.id]||[post.title,post.skills.slice(0,2).join(' · ')];
  const details=organization?[post.mode,post.duration,companyFor(post.company).place]:[post.commitment||'Open to collaborators',...post.skills.slice(0,2)];
  return '<div class="social-flyer flyer-'+safe(theme)+' flyer-layout-'+layout+'" aria-hidden="true"><div class="flyer-art"></div><div class="flyer-content"><div class="flyer-top">'+(organization?'<span class="company-flyer-brand">'+companyMark(companyFor(post.company))+safe(companyFor(post.company).name)+'</span>':'<span>'+safe(post.author)+'</span>')+'<span>'+safe(category)+'</span></div><div class="flyer-title"><strong>'+safe(headline)+'</strong><span>'+safe(subtitle)+'</span></div><div class="flyer-bottom">'+details.filter(Boolean).map(detail=>'<span>'+safe(detail)+'</span>').join('')+'</div></div></div>';
}
function toggleSocial(map,id) {
  const viewer=participantKey(), values=map.get(viewer)||new Set();
  if(values.has(id))values.delete(id);else values.add(id);
  map.set(viewer,values);
  return values.has(id);
}
function groupPage(id) {
  const group=peerPosts.find(post=>post.id===id&&post.kind==='Community');
  if(!group)return heading('Community unavailable','This group may belong to an earlier browser-tab session.')+link('Back to the feed','community');
  const members=groupMembers.get(id)||new Map(), alias=members.get(participantKey()), messages=groupMessages.get(id)||[];
  return '<div class="community-header">'+heading(group.title,group.description)+link('Back to the feed','community')+'</div><div class="community-layout"><section class="stack">'+socialFlyer(group)+
    '<section class="card stack"><h2>Community conversation</h2>'+
    (alias?'<form id="groupMessage" data-group="'+safe(id)+'"><label for="groupMessageText">Write a message as '+safe(alias)+'</label><textarea id="groupMessageText" required maxlength="450" placeholder="Use fictional information"></textarea><div class="actions"><button>Post message</button></div></form>':'<p>Join this demo community to post under an alias.</p>')+
    (messages.length?messages.map(message=>'<article class="group-message"><strong>'+safe(message.author)+'</strong><p>'+safe(message.text)+'</p></article>').join(''):'<p>No messages yet.</p>')+
    '</section></section><aside class="card stack"><h2>About this community</h2><p>Hosted by '+safe(group.author)+'</p><p>'+safe(group.commitment||'Schedule to be decided')+'</p>'+tags(group.skills)+'<p>'+members.size+' '+(members.size===1?'member':'members')+' in this session</p>'+
    button(alias?'Leave community':'Join community','membership',id,'aria-pressed="'+Boolean(alias)+'"')+'</aside></div>';
}
function feedComments(id) {
  if(!social.openThreads.has(id))return '';
  const comments=social.thread(id);
  return '<section class="feed-thread" aria-label="Post comments">'+
    (comments.length?comments.map(comment=>'<article class="group-message"><strong>'+safe(comment.author)+'</strong><p>'+safe(comment.text)+'</p></article>').join(''):'<p>No comments yet.</p>')+
    '<form class="feed-comment-form" data-post="'+safe(id)+'"><label for="comment-'+safe(id)+'">Comment anonymously</label><div><input id="comment-'+safe(id)+'" name="comment" maxlength="350" required placeholder="Write a fictional comment"><button>Post</button></div></form></section>';
}
function communityCards() {
  const profile=selected&&approved[selected.id];
  const organizationPosts=allJobs.map(job=>({...job,kind:typeOf(job),organization:true}));
  const news=companyNews.map(post=>({...post,kind:'News',organization:true}));
  const mixed=[...peerPosts.filter(post=>!flyerHeadlines[post.id]),...organizationPosts.slice(0,1),...news.slice(0,1),...peerPosts.filter(post=>flyerHeadlines[post.id]),...organizationPosts.slice(1),...news.slice(1)];
  const items=mixed.filter(post=>
    (communityFilters.kind==='All'||(communityFilters.kind==='Saved'?savedOpportunities.has(post.id):post.kind===communityFilters.kind))&&
    normalize([post.title,post.description,post.skills.join(' '),post.author||companyFor(post.company).name].join(' ')).includes(normalize(communityFilters.search)));
  if(communityFilters.sort==='Fit'&&profile) items.sort((a,b)=>(communityFit(b,profile)??-1)-(communityFit(a,profile)??-1));
  return items.map(post=>{
    const company=post.organization?companyFor(post.company):null;
    const fit=communityFit(post,profile);
    const newsPost=post.kind==='News';
    const type=newsPost?'<span class="post-kind news-kind">Company news</span>':post.kind==='Community'?'<span class="post-kind community-kind">Community</span>':post.kind==='Project'?'<span class="post-kind project-kind">Project call</span>':'<span class="post-kind job-kind">Job offer</span>';
    const liked=social.liked(post.id,participantKey()), count=social.likeCount(post.id), comments=social.thread(post.id).length;
    const threadOpen=social.openThreads.has(post.id);
    const identity=company?companyMark(company):'<span class="community-avatar" aria-hidden="true">'+safe(post.author.split(' ').at(-1))+'</span>';
    return '<article class="card community-post"><div class="post-company">'+identity+'<div><strong>'+safe(company?.name||post.author)+'</strong><span>'+safe(company?'Fictional company':'Anonymous participant')+'</span></div>'+type+'</div>'+
      '<div class="social-post-copy"><h2>'+safe(post.title)+'</h2><p>'+safe(post.description)+'</p></div>'+(newsPost?'<div class="news-visual"><span>Company update</span><strong>'+safe(company.name)+'</strong></div>':socialFlyer(post))+'<div class="social-meta">'+tags(post.skills)+(post.commitment?'<p class="community-commitment">'+safe(post.commitment)+'</p>':'')+
      (fit===null?'':'<div class="community-fit">'+fitBar('Skill overlap',fit)+'</div>')+
      (newsPost?'<details class="news-detail"><summary>Read the update</summary><p>'+safe(post.update)+'</p></details>':'')+
      '</div><div class="social-counts"><span>'+count+' '+(count===1?'like':'likes')+'</span><span>'+comments+' '+(comments===1?'comment':'comments')+'</span></div><div class="actions social-actions">'+(newsPost?link('Company profile','company/'+post.company):company?link('Open opportunity','job/'+post.id):post.kind==='Community'?link('Open community','group/'+post.id):button(hasInterest(post.id)?'Withdraw interest':'I’m interested','peer-interest',post.id,'class="secondary" aria-pressed="'+Boolean(hasInterest(post.id))+'"'))+button(liked?'Liked':'Like','like-post',post.id,'class="quiet" aria-pressed="'+liked+'"')+
      button(threadOpen?'Hide comments':'Comment','toggle-comments',post.id,'class="quiet" aria-expanded="'+threadOpen+'"')+
      button(savedOpportunities.has(post.id)?'Saved':'Save','community-save',post.id,'class="quiet" aria-label="'+(savedOpportunities.has(post.id)?'Unsave ':'Save ')+safe(post.title)+'"')+'</div>'+feedComments(post.id)+'</article>';
  }).join('')||'<p class="card">No posts match these filters.</p>';
}
function communityPage() {
  const profile=selected&&approved[selected.id];
  return '<div class="community-header social-masthead"><div>'+heading('Community feed','Follow fictional companies, discover work and find people to build with.')+'</div><div class="masthead-actions">'+button('Create a community','open-composer','Community')+button('Post a project call','open-composer','Project','class="secondary"')+'</div></div>'+
    '<div class="community-layout social-layout"><aside class="stack community-rail" aria-label="Community shortcuts"><section class="card rail-panel"><h2>Discover</h2><a href="#jobs">Opportunity board</a><a href="#companies">Company directory</a><a href="#journey">Employee journey</a></section><section class="card rail-panel"><h2>Your feed</h2>'+button('Browse company updates','community-kind','News','class="secondary"')+button('View saved posts','community-kind','Saved','class="secondary"')+'</section></aside><section class="stack social-stream"><details class="card community-composer"><summary>Create an anonymous call</summary><form id="communityForm"><p>Use fictional information and leave out names, contact details, schools, and identifying links. This demo keeps posts in the current tab.</p><div class="field-grid"><div><label for="communityKind">Post type</label><select id="communityKind"><option>Project</option><option>Community</option></select></div><div><label for="communityCommitment">Time commitment</label><input id="communityCommitment" maxlength="90" placeholder="e.g. 4 weeks · 2 hours/week"></div></div><label for="communityTitle">Title</label><input id="communityTitle" required maxlength="100"><label for="communityDescription">Call for collaborators</label><textarea id="communityDescription" required maxlength="650"></textarea><label for="communitySkills">Skills, separated by commas</label><input id="communitySkills" required maxlength="250"><div class="actions"><button>Publish anonymously</button></div></form></details>'+
    '<div class="card community-controls"><div class="feed-switch" aria-label="Post type">'+[['All','All posts'],['Job offer','Jobs'],['Project','Projects'],['Community','Communities'],['News','Company news'],['Saved','Saved']].map(([kind,label])=>button(label,'community-kind',kind,'aria-pressed="'+(kind===communityFilters.kind)+'"')).join('')+'</div><div class="field-grid"><div><label for="communitySearch">Search by skill or topic</label><input id="communitySearch" type="search" value="'+safe(communityFilters.search)+'"></div><div><label for="communitySort">Sort posts</label><select id="communitySort"><option value="Recent"'+(communityFilters.sort==='Recent'?' selected':'')+'>Feed order</option><option value="Fit"'+(communityFilters.sort==='Fit'?' selected':'')+(profile?'':' disabled')+'>Best skill overlap</option></select></div></div></div>'+
    '<div id="communityPosts" class="stack">'+communityCards()+'</div></section><aside class="stack community-aside"><section class="card"><h2>Skills-first discovery</h2>'+
    (profile?'<p>Your approved skills are used to explain overlap with each post.</p>'+tags(profile.skills):'<p>Approve a fictional profile to see skill overlap and sort by fit.</p>'+link('Open candidate desk','candidate'))+'</section>'+
    '<section class="card news-rail"><h2>Company updates</h2>'+companyNews.map(post=>'<div class="rail-story">'+companyMark(companyFor(post.company))+'<p><strong>'+safe(post.title)+'</strong><br><span>'+safe(companyFor(post.company).name)+'</span></p></div>').join('')+button('Show all updates','community-kind','News','class="secondary"')+'</section></aside></div>';
}
function refreshCommunity(action,value) {
  document.querySelector('#communityPosts').innerHTML=communityCards();
  document.querySelectorAll('[data-action="community-kind"]').forEach(control=>control.setAttribute('aria-pressed',String(control.dataset.value===communityFilters.kind)));
  if(action) [...main.querySelectorAll('[data-action="'+action+'"]')].find(control=>control.dataset.value===value)?.focus();
}
function suggestionGroups(choices,profile) {
  return [false,true].map(project=>{
    const items=choices.filter(job=>isProject(job)===project).slice(0,2);
    if(!items.length)return '';
    return '<section class="suggestion-group"><h2>'+(project?'Suggested projects':'Suggested jobs')+'</h2><div class="cards">'+items.map(job=>jobCard(job,profile)).join('')+'</div></section>';
  }).join('');
}
function relatedTo(job) {
  const similarity = other => Number(other.company===job.company)+other.skills.filter(skill=>job.skills.some(required=>normalize(required)===normalize(skill))).length*2;
  return allJobs.filter(other=>other.id!==job.id).sort((a,b)=>similarity(b)-similarity(a));
}
function jobPage(id) {
  const job=jobFor(id);
  if (!job) return heading('Role unavailable','Return to Explore Jobs to find another opening.');
  const profile=selected && approved[selected.id], company=companyFor(job.company);
  const application=selected && applications.find(item=>item.job===id && item.profile===selected.id);
  return '<div class="role-heading">'+companyMark(company)+heading(job.title,company.name+' · '+company.place)+kindBadge(job)+'</div><div class="role-layout"><section class="card role-detail"><h2>About this '+(isProject(job)?'project':'role')+'</h2><p>'+safe(job.summary||job.description)+'</p>'+
    factList([['Team',job.team],['Engagement',job.engagement],['Work modality',job.mode],[isProject(job)?'Stipend':'Compensation',payOf(job)],['Schedule',job.schedule],['Timeline',job.duration]])+
    (isProject(job)?'<h3>Expected deliverable</h3><p>'+safe(job.deliverable)+'</p>':'')+'<h3>Essential skills</h3>'+tags(job.skills)+roleSections(job)+link('Company profile','company/'+company.id)+'</section><section class="card role-application"><h2>Your application</h2>'+
    (profile?score(profile,job)+(application?'<p>Application status: '+safe(application.status)+'.</p>':button('Submit demo application','apply',id)):(selected?'<p class="fit-example">Example fit for the selected fictional persona.</p>'+score(selected,job):'')+'<p>Approve a fictional profile to apply in the classroom simulation.</p>'+link('Open candidate desk','candidate'))+'</section></div><div class="related-opportunities">'+suggestionGroups(relatedTo(job),profile)+'</div>';
}
const milestones = job => isProject(job)
  ? ['Welcome briefing','Review the project brief','Submit the deliverable']
  : ['Welcome briefing','Meet your team','Complete your first assignment'];
const deskLinks = (links,current) => '<nav class="desk-links" aria-label="Workspace navigation">'+links.map(([label,target])=>'<a href="#'+target+'"'+(target===current?' aria-current="page"':'')+'>'+label+'</a>').join('')+'</nav>';
const candidateLinks = current => deskLinks([['Profile & applications','candidate'],['Employee journey','journey']],current);
const employerLinks = current => deskLinks([['Recruiting & audit','employer'],['People dashboard','people']],current);
function applicationSummary(item) {
  const job=jobFor(item.job);
  return '<article class="application-row"><strong>'+safe(job.title+' · '+item.status)+'</strong><span>'+safe(companyFor(job.company).name+' · '+typeOf(job))+'</span>'+
    (item.status==='Offer sent'?'<p>Accepting shares this fictional persona’s name in the employer’s people dashboard.</p>'+button('Accept demo offer','accept',job.id):'')+'</article>';
}
function employeeJourney() {
  const preferences=workPreferences.get(preferenceKey())||{};
  const items=selected?applications.filter(item=>item.profile===selected.id):[];
  const work=selected?engagements.filter(item=>item.profile===selected.id):[];
  return heading('Employee journey','Follow your fictional applications, offers, and first milestones at work.')+candidateLinks('journey')+
    '<div class="workspace-stats"><div><strong>'+items.length+'</strong><span>Applications</span></div><div><strong>'+items.filter(item=>item.status==='Offer sent').length+'</strong><span>Pending offers</span></div><div><strong>'+work.length+'</strong><span>Active engagements</span></div></div>'+
    '<section class="card journey-preferences"><h2>My work preferences</h2>'+factList([['Interests',preferences.interest||'Not set'],['Available from',preferences.availability||'Not set'],['Preferred weekly hours',preferences.hours||'Not set'],['Engagement',preferences.engagement||'Open to all']])+link('Edit in Candidate Desk','candidate')+'</section><div class="split"><section class="card stack"><h2>Application timeline</h2>'+(items.length?items.map(applicationSummary).join(''):'<p>Choose a fictional persona and submit an application to see your progress.</p>'+link('Explore opportunities','jobs'))+'</section>'+
    '<section class="card stack"><h2>Onboarding & milestones</h2>'+(work.length?work.map(item=>{
      const job=jobFor(item.job), company=companyFor(job.company), steps=milestones(job);
      return '<article class="journey-card">'+companyMark(company)+'<h3>'+safe(job.title)+'</h3><p>'+safe(company.name)+' · '+safe(typeOf(job))+'</p>'+factList([['Team',job.team],['Schedule',job.schedule],['Work modality',job.mode]])+'<progress value="'+item.completed.length+'" max="'+steps.length+'" aria-label="Onboarding progress"></progress><ul class="milestones">'+steps.map((step,index)=>'<li><label><input type="checkbox" data-milestone="'+index+'" data-engagement="'+safe(job.id)+'"'+(item.completed.includes(step)?' checked':'')+'> '+safe(step)+'</label></li>').join('')+'</ul></article>';
    }).join(''):'<p>Accept a demo offer to start onboarding, or preview a fictional employee who has already joined a team.</p><div class="actions">'+button('Try an active employee','employee-example')+link('Open candidate desk','candidate')+'</div>')+'</section></div>'+applicationInbox();
}
function peopleDashboard() {
  const company=companyFor(workforceCompany);
  const people=engagements.filter(item=>jobFor(item.job).company===company.id);
  const companyApplications=applications.filter(item=>jobFor(item.job).company===company.id);
  return heading('People dashboard','Review the fictional employees and project collaborators at each company.')+employerLinks('people')+
    '<section class="workspace-org card"><div class="row">'+companyMark(company)+'<h2>'+safe(company.name)+'</h2></div><div><label for="peopleCompany">Demo company</label><select id="peopleCompany">'+companies.map(item=>'<option value="'+item.id+'"'+(item.id===company.id?' selected':'')+'>'+safe(item.name)+'</option>').join('')+'</select></div></section>'+
    '<div class="workspace-stats"><div><strong>'+people.filter(item=>!isProject(jobFor(item.job))).length+'</strong><span>Employees</span></div><div><strong>'+people.filter(item=>isProject(jobFor(item.job))).length+'</strong><span>Project collaborators</span></div><div><strong>'+companyApplications.filter(item=>item.status==='Offer sent').length+'</strong><span>Pending offers</span></div></div>'+
    '<section class="card"><h2>Team roster</h2><p>Names appear for fictional people who accepted an offer.</p>'+
    (people.length?'<div class="table"><table><thead><tr><th scope="col">Team member</th><th scope="col">Role or project</th><th scope="col">Team &amp; work setup</th><th scope="col">Onboarding</th></tr></thead><tbody>'+people.map(item=>{
      const person=profiles.find(profile=>profile.id===item.profile), job=jobFor(item.job);
      return '<tr><th scope="row">'+safe(person.label)+'</th><td>'+safe(job.title)+'<br><span class="muted">'+safe(isProject(job)?'Project collaborator':'Employee')+'</span></td><td>'+safe(job.team||'Team not specified')+'<br><span class="muted">'+safe(job.mode)+'</span></td><td>'+item.completed.length+' / '+milestones(job).length+' milestones</td></tr>';
    }).join('')+'</tbody></table></div>':'<p>There are no accepted offers for this demo company yet.</p>')+'</section>';
}
const defaultAlerts={status:true,offer:true};
const alertSettings=profile=>alertPreferences.get(profile)||defaultAlerts;
function notifyApplicant(item, category, message) {
  if(!alertSettings(item.profile)[category])return;
  const messages=inboxes.get(item.profile)||[];
  inboxes.set(item.profile,[{message,job:item.job,read:false},...messages]);
}
function applicationInbox() {
  if(!selected)return '';
  const messages=inboxes.get(selected.id)||[], settings=alertSettings(selected.id);
  const unread=messages.filter(message=>!message.read).length;
  const checkbox=(key,label)=>'<label><input type="checkbox" data-alert="'+key+'"'+(settings[key]?' checked':'')+'> '+label+'</label>';
  return '<section class="card application-inbox"><div class="inbox-heading"><h2>Application notifications</h2><span class="tag">'+unread+' unread</span></div><p>In-app notifications for this fictional persona and browser tab.</p>'+
    '<fieldset class="profile-preferences"><legend>Notify me about</legend>'+checkbox('status','Application status changes')+checkbox('offer','New offers')+'</fieldset>'+
    (messages.length?'<ul class="inbox-list">'+messages.map(item=>'<li class="'+(item.read?'read':'unread')+'"><a href="#job/'+safe(item.job)+'">'+safe(jobFor(item.job).title)+'</a><span>'+safe(item.message)+'</span>'+(item.read?'':'<strong>New</strong>')+'</li>').join('')+'</ul>':'<p>No notifications yet.</p>')+
    (unread?button('Mark all as read','read-alerts','','class="secondary"'):'')+'</section>';
}
function showEmployerPreview(profile, privatePreview, state='Draft') {
  const approvedView=employerProjection(profile);
  const fields=['Full name','Email and phone','School or institution','Address and personal links'];
  return '<article class="cv-anonymous"><div class="cv-preview-heading"><strong>'+safe(approvedView.id||'Anonymous preview')+'</strong><span class="tag">'+safe(privatePreview?'Private simulation':state)+'</span></div>'+
    '<div class="cv-redactions">'+fields.map(field=>'<div><span>'+field+'</span><span class="cv-mask" aria-hidden="true"></span><span class="cv-hidden-label">Hidden</span></div>').join('')+'</div>'+
    '<h3>Visible skills</h3>'+(approvedView.skills.length?tags(approvedView.skills):'<p>No recognized skills yet.</p>')+
    '<h3>Visible evidence</h3><p>'+safe(approvedView.evidence||'No evidence added. You can write a short job-relevant summary.')+'</p>'+
    '<p class="muted detail">'+(privatePreview?'This is a local simulation. The uploaded CV and this preview stay in your browser.':'Only the approved ID, skills, and evidence appear in employer comparison. Review free text for other identifying details.')+'</p></article>';
}
function sampleCvLinks() {
  return '<section class="card"><h2>Fictional CV samples</h2><p>Download a selectable-text PDF for each demo persona, then upload it above.</p><ul class="cv-downloads">'+sampleCvs.map(person=>'<li><a href="./samples/cvs/'+safe(person.slug)+'.pdf" download>'+safe(person.name)+' <span>PDF</span></a></li>').join('')+'</ul></section>';
}
function currentCandidateDraft() {
  const field=id=>document.getElementById(id).value;
  return {id:selected?.id,skills:skillsOf(field('skills')),evidence:field('evidence').trim(),mode:field('preferred'),minimum:Number(field('minimum'))};
}
function candidatePage() {
  const preferences=workPreferences.get(preferenceKey())||{};
  const draftIsPrivate=!selected;
  const copy=selected && approved[selected.id];
  const submitted=selected?applications.filter(item=>item.profile===selected.id):[];
  const recommendations=copy?[...allJobs].sort((a,b)=>(match(copy,b).mutual??-1)-(match(copy,a).mutual??-1)) : [];
  return heading('Candidate desk','Prepare an anonymous profile, choose what is shared, and track demo applications.')+candidateLinks('candidate')+'<div class="layout"><aside class="stack"><section class="card"><h2>Fictional candidates</h2><label for="profile">Choose a demo persona</label><select id="profile">'+profiles.map(item=>'<option value="'+item.id+'"'+(selected?.id===item.id?' selected':'')+'>'+safe(item.label+' · '+item.path)+'</option>').join('')+'<option value="private"'+(draftIsPrivate?' selected':'')+'>Private CV workspace</option></select><div class="actions">'+button('Clear private CV','clear','', 'class="secondary"')+'</div></section><section class="card"><h2>Read a private CV</h2><p>PDF with selectable text, DOCX, or plain text. The file stays in this tab. Private CV data is excluded from the employer and application simulation.</p><label for="cv">Open a local file</label><input type="file" id="cv" accept=".pdf,.docx,.txt"><label for="privateText">Or paste CV text</label><textarea id="privateText" maxlength="40000">'+safe(privateText)+'</textarea>'+button('Review private text','parse')+'</section>'+sampleCvLinks()+'</aside>'+
  '<div class="stack"><form id="profileForm" class="card"><h2>'+ (draftIsPrivate?'Private review':'Anonymous profile review')+'</h2><p>'+(draftIsPrivate?'Only recognized skills are suggested. Use the editor to correct the draft. This workspace stays private.':'Only the approved profile enters the demo. Names and schools from the selected persona are excluded. Keep identifying details out of the editable fields.')+'</p><label for="skills">Skills, separated by commas</label><input id="skills" maxlength="300" value="'+safe(draft.skills.join(', '))+'"><label for="evidence">Job-relevant evidence</label><textarea id="evidence" maxlength="450">'+safe(draft.evidence)+'</textarea><label for="preferred">Preferred modality</label><select id="preferred">'+options([...modes,'Any'],draft.mode)+'</select><label for="minimum">Minimum monthly salary, MXN</label><input id="minimum" type="number" min="0" max="9999999" required value="'+safe(draft.minimum)+'"><fieldset class="profile-preferences"><legend>Private work preferences</legend><p>These fields stay in this tab and are excluded from employer views and matching.</p><div class="field-grid"><div><label for="interest">Roles or projects of interest</label><input id="interest" maxlength="120" value="'+safe(preferences.interest)+'"></div><div><label for="availability">Earliest availability</label><input id="availability" type="date" value="'+safe(preferences.availability)+'"></div><div><label for="hours">Preferred hours per week</label><input id="hours" type="number" min="1" max="60" value="'+safe(preferences.hours)+'"></div><div><label for="engagementPreference">Preferred engagement</label><select id="engagementPreference">'+options(['Open to all','Full-time','Part-time','Fixed-term project'],preferences.engagement||'Open to all')+'</select></div></div></fieldset><div class="actions"><button>'+ (draftIsPrivate?'Save private review':'Approve demo profile')+'</button>'+(copy?button('Withdraw profile','withdraw','', 'class="secondary"'):'')+'</div></form>'+
  '<section class="card"><h2>Employer view preview</h2><p>Blurred blocks represent fields excluded from this view.</p><div id="cvEmployerPreview">'+showEmployerPreview(copy||{...draft,id:selected?.id},draftIsPrivate,copy?'Approved':'Draft')+'</div></section>'+
  '<section class="card"><h2>My demo applications</h2>'+(submitted.length?submitted.map(applicationSummary).join(''):'<p>No applications for this persona.</p>')+'</section>'+applicationInbox()+
  (recommendations.length?suggestionGroups(recommendations,copy):'')+'</div></div>';
}
const postingFields = [
  ['responsibilities','Responsibilities'],
  ['minimumRequirements','Minimum requirements'],
  ['preferredQualifications','Preferred experience'],
  ['roleBenefits','Benefits or project support'],
  ['selectionSteps','Selection process']
];
const asLines = value => value.split(/\r?\n/).map(line=>line.trim()).filter(Boolean).slice(0,12);
function employerPage() {
  const job=jobFor(activeVacancy);
  const incoming=applications.filter(item=>item.job===activeVacancy && approved[item.profile] && item.status!=='Accepted');
  const talent=Object.values(approved).map(profile=>({profile,score:match(profile,job)})).sort((a,b)=>(b.score.employer??-1)-(a.score.employer??-1));
  return heading('Employer desk','Audit a vacancy and compare approved fictional talent using job-relevant evidence.')+employerLinks('employer')+
    '<div class="split"><form id="vacancyForm" class="card"><h2>Create a demo publication</h2><label for="postingType">Publication type</label><select id="postingType">'+options(['Job offer','Project'],'Job offer')+'</select><label for="org">Company</label><select id="org">'+companies.map(org=>'<option value="'+org.id+'">'+safe(org.name)+'</option>').join('')+'</select><label for="title">Job title</label><input id="title" required maxlength="100"><label for="desc">Job description</label><textarea id="desc" required maxlength="3000">'+safe(auditText)+'</textarea><label for="requirements">Essential skills, separated by commas</label><input id="requirements" required maxlength="300"><label for="offered">Modality</label><select id="offered">'+options(modes,'Hybrid')+'</select><fieldset id="projectFields" hidden><legend>Project brief</legend><label for="duration">Timeline</label><input id="duration" maxlength="45" placeholder="e.g. 4 weeks" disabled><label for="deliverable">Expected deliverable</label><textarea id="deliverable" maxlength="450" disabled></textarea></fieldset><fieldset class="profile-preferences"><legend>Role details</legend><p>Add job-related evidence and practical working conditions. Enter one item per line in list fields.</p><div class="field-grid"><div><label for="team">Team or department</label><input id="team" maxlength="100"></div><div><label for="roleSchedule">Working hours and schedule</label><input id="roleSchedule" maxlength="160"></div></div><div id="engagementField"><label for="engagement">Employment type</label><select id="engagement">'+options(['Full-time','Part-time','Fixed-term contract'],'Full-time')+'</select></div>'+postingFields.map(([id,label])=>'<label for="'+id+'">'+label+'</label><textarea id="'+id+'" maxlength="1200" rows="3"></textarea>').join('')+'</fieldset><label for="salary" id="payLabel">Monthly salary, MXN</label><input id="salary" required type="number" min="0" max="9999999"><div class="actions">'+button('Use audit example','preset','', 'class="secondary"')+button('Run wording audit','audit')+'<button>Publish opportunity</button></div></form>'+
    '<div class="stack"><section class="card"><h2>Wording audit</h2><p>Review suggestions in context. The audit never changes the vacancy automatically.</p><div id="findings">'+findingsMarkup()+'</div><div class="actions">'+button('Ask on-device AI about the example','ai','', 'class="secondary"')+'</div><p id="aiResult" class="detail" aria-live="polite"></p></section>'+
    '<section class="card"><h2>Application pipeline</h2><label for="vacancy">Vacancy to review</label><select id="vacancy">'+allJobs.map(item=>'<option value="'+item.id+'"'+(item.id===activeVacancy?' selected':'')+'>'+safe(item.title)+'</option>').join('')+'</select>'+
    (incoming.length?incoming.map(item=>'<div class="actions"><strong>'+safe(item.profile+' · '+item.status)+'</strong>'+(item.status==='Submitted'?button('Mark under review','review',item.profile):item.status==='Under review'?button('Send demo offer','offer',item.profile):'')+'</div>').join(''):'<p>No active applications for this role.</p>')+'</section></div></div>'+
    '<section class="card" style="margin-top:1rem"><h2>Anonymous talent comparison</h2><p>Only profiles approved in this session appear here.</p><div class="table"><table><thead><tr><th scope="col">Profile</th><th scope="col">Evidence</th><th scope="col">Compatibility</th></tr></thead><tbody>'+talent.map(({profile})=>'<tr><th scope="row">'+safe(profile.id)+tags(profile.skills)+'</th><td>'+safe(profile.evidence)+'</td><td>'+score(profile,job)+'</td></tr>').join('')+'</tbody></table></div>'+(talent.length?'':'<p>Approve a persona in Candidate Desk to start comparing.</p>')+'</section>';
}
const example = 'We need young, energetic applicants from a prestigious university. Native English speaker and male candidates preferred.';
function findingsMarkup() {
  if(!auditInput.trim()) return '<p>Enter a vacancy or load the example.</p>';
  const learned = learnedReview(auditInput);
  const rules = latestAudit.length?'<ul>'+latestAudit.map(item=>'<li><strong>'+safe(item.phrase)+'</strong> · '+safe(item.reason)+'. '+safe(item.suggestion)+'</li>').join('')+'</ul>':'<p>No phrases matched the four demo rules. Review the posting manually.</p>';
  return rules + '<h3>Learned wording check</h3>' + (learned.length
    ? '<p>A model trained on fictional examples marked these sentences for human review:</p><ul>'+learned.map(sentence=>'<li>'+safe(sentence)+'</li>').join('')+'</ul>'
    : '<p>The classifier found no sentences to flag. It uses a small fictional training set and can miss problematic language.</p>');
}
function guide() {
  return heading('How CandidAIte works','A classroom demonstration of candidate control, job relevance and human review.')+
  '<div class="cards"><section class="card"><h2>Prepare a profile</h2><p>Choose a fictional candidate, review the skills and evidence, and approve the employer preview. A real CV can be read in a separate private workspace.</p>'+link('Candidate desk','candidate')+'</section>'+
  '<section class="card"><h2>Explore and apply</h2><p>Browse company posts for job offers and project briefs, or use Community Feed to discover and publish anonymous calls. Preview the deliverables and apply with an approved fictional profile. Track the application in Employee Journey.</p>'+link('Find a role','jobs')+'</section>'+
  '<section class="card"><h2>Review talent</h2><p>Audit wording, compare anonymous evidence, and send a demo offer after review. An accepted offer appears on the People Dashboard.</p>'+link('Employer desk','employer')+'</section></div>'+
  '<div class="split" style="margin-top:1rem"><section class="card"><h2>Ethics &amp; transparency</h2><ul><li><strong>Hide:</strong> names, schools, photos, age, addresses, and contact information from initial comparison.</li><li><strong>Keep:</strong> job-relevant skills, projects and justified qualifications.</li><li><strong>Review:</strong> free text and credentials that may identify a person or reveal irrelevant information.</li></ul><p>A rights-based perspective supports consent and control. A Kantian duty to treat people as ends supports review and explanations. Test those commitments by changing only the identity cues in two otherwise equivalent CVs.</p><p><a href="https://github.com/KatiaUribe23/candidAIte/blob/main/docs/cv-screening-policy.md">Evidence and CV screening policy</a></p></section>'+
  '<section class="card"><h2>Rules, scores, and AI</h2><p>Employer fit is the percentage of essential skills demonstrated. Candidate fit assigns half the score to the chosen modality and half to the salary minimum. Mutual fit is their geometric mean. Fit bands are red below 50%, yellow at 50–84%, and green at 85–100%. Missing skills are explained and no score rejects a candidate.</p><p>The wording audit uses four explicit rules and a separate local text classifier trained on fictional examples. On supported Chrome devices, the optional Gemini Nano action analyzes the built-in fictional vacancy. Private documents, applicant data, and scores are outside that AI action.</p><p>Session data clears on reload. The prototype has no real job submissions or hiring actions.</p></section></div>';
}
function render() {
  const [area,id]=(location.hash.slice(1)||'jobs').split('/');
  const pages={jobs:explore,companies:companyPage,company:()=>companyPage(id),job:()=>jobPage(id),candidate:candidatePage,journey:employeeJourney,community:communityPage,group:()=>groupPage(id),employer:employerPage,people:peopleDashboard,guide};
  main.innerHTML=(pages[area]||explore)();
  const navArea=area==='company'?'companies':area==='job'?'jobs':area==='journey'?'candidate':area==='people'?'employer':area==='group'?'community':area;
  document.querySelectorAll('header nav a').forEach(anchor=>anchor.hash==='#'+navArea?anchor.setAttribute('aria-current','page'):anchor.removeAttribute('aria-current'));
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
  if(event.target.id==='skills'||event.target.id==='evidence'){
    document.querySelector('#cvEmployerPreview').innerHTML=showEmployerPreview(currentCandidateDraft(),!selected);
    return;
  }
  if(event.target.id==='communitySearch'||event.target.id==='communitySort'){
    communityFilters[event.target.id==='communitySearch'?'search':'sort']=event.target.value;return refreshCommunity();
  }
  if(event.target.id==='search'){opportunityFilters.search=event.target.value;document.querySelector('#heroSearch').value=event.target.value;}
  else if(event.target.id==='modeFilter') opportunityFilters.mode=event.target.value;
  else return;
  refreshOpportunities();
});
main.addEventListener('change',async event=>{
  const {id,value,files}=event.target;
  if(id==='profile'){
    fileGeneration++;
    selected=profiles.find(item=>item.id===value)||null;
    draft=selected?{...(approved[selected.id]||selected)}:{skills:extractSkills(privateText),evidence:'',mode:'Any',minimum:0};
    return render();
  }
  if(event.target.dataset.alert&&selected){
    const key=event.target.dataset.alert;
    alertPreferences.set(selected.id,{...alertSettings(selected.id),[key]:event.target.checked});
    return setStatus('Notification preferences updated.');
  }
  if(id==='postingType'){
    const project=value==='Project';
    document.querySelector('#projectFields').hidden=!project;
    document.querySelector('#engagementField').hidden=project;
    for(const field of document.querySelectorAll('#projectFields input,#projectFields textarea')) {field.disabled=!project;field.required=project;}
    document.querySelector('#payLabel').textContent=project?'Monthly-equivalent project stipend, MXN':'Monthly salary, MXN';
    return;
  }
  if(id==='peopleCompany'){workforceCompany=value;return render();}
  if(event.target.dataset.engagement){
    const item=engagements.find(item=>item.job===event.target.dataset.engagement&&item.profile===selected?.id);
    if(!item)return;
    const step=milestones(jobFor(item.job))[Number(event.target.dataset.milestone)];
    if(!step)return;
    item.completed=event.target.checked?[...new Set([...item.completed,step])]:item.completed.filter(completed=>completed!==step);
    const progress=event.target.closest('.journey-card').querySelector('progress');
    progress.value=item.completed.length;
    return setStatus('Journey updated.');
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
  if(event.target.id==='heroSearchForm')return searchFromHero(field('heroSearch').trim());
  if(event.target.id==='profileForm'){
    draft=currentCandidateDraft();
    if(selected){
      const projection=employerProjection(draft);
      if(!projection.skills.length||!projection.evidence.replace(/\[redacted\]/gi,'').trim()) return setStatus('Add a skill and job-relevant evidence before approving.');
      approved[selected.id]=projection;
    }
    workPreferences.set(preferenceKey(),{interest:field('interest').trim(),availability:field('availability'),hours:field('hours'),engagement:field('engagementPreference')});
    render();setStatus(selected?'Fictional profile approved.':'Private review saved in this tab.');
  }
  if(event.target.matches('.feed-comment-form')){
    const input=event.target.elements.comment, text=input.value.trim(), id=event.target.dataset.post;
    if(!text)return;
    const alias=selected?'Member '+String(101+profiles.findIndex(profile=>profile.id===selected.id)):'Guest';
    social.postComment(id,alias,text);refreshCommunity();
    document.getElementById('comment-'+id)?.focus();
    return setStatus('Anonymous comment posted.');
  }
  if(event.target.id==='groupMessage'){
    const id=event.target.dataset.group, alias=groupMembers.get(id)?.get(participantKey()), message=field('groupMessageText').trim();
    if(!alias||!message)return;
    const messages=groupMessages.get(id)||[];
    groupMessages.set(id,[{author:alias,text:message},...messages]);
    render();return setStatus('Anonymous message posted.');
  }
  if(event.target.id==='communityForm'){
    const title=field('communityTitle').trim(), description=field('communityDescription').trim(), skills=skillsOf(field('communitySkills'));
    if(!title||!description||!skills.length)return setStatus('Add a title, description, and at least one skill.');
    const id=peerPosts.length+1;
    const post={id:'peer-'+id,author:'Peer '+String(300+id),kind:field('communityKind'),title,description,skills,commitment:field('communityCommitment').trim()};
    peerPosts.unshift(post);
    if(post.kind==='Community')groupMembers.set(post.id,new Map([[participantKey(),post.author]]));
    Object.assign(communityFilters,{kind:'All',search:'',sort:'Recent'});
    render();document.querySelector('#communityPosts h2')?.scrollIntoView({block:'nearest'});
    return setStatus(post.kind==='Community'?'Community created. Open it from the feed.':'Anonymous call published for this session.');
  }
  if(event.target.id==='vacancyForm'){
    const skills=skillsOf(field('requirements'));
    if(!skills.length||!field('title').trim()||!field('desc').trim()||(field('postingType')==='Project'&&(!field('duration').trim()||!field('deliverable').trim()))) return setStatus('Complete the publication details and add at least one essential skill.');
    activeVacancy='custom-'+(allJobs.length+1);
    const description=field('desc').trim();
    auditText=description;auditInput=[description,...postingFields.map(([id])=>field(id))].join('\n');latestAudit=audit(auditInput);
    allJobs.push({id:activeVacancy,company:field('org'),title:field('title').trim(),description,mode:field('offered'),salary:Number(field('salary')),skills,team:field('team').trim(),schedule:field('roleSchedule').trim(),engagement:field('postingType')==='Project'?'Fixed-term project':field('engagement'),responsibilities:asLines(field('responsibilities')),requirements:asLines(field('minimumRequirements')),preferred:asLines(field('preferredQualifications')),benefits:asLines(field('roleBenefits')),interview:asLines(field('selectionSteps')),...(field('postingType')==='Project'?{duration:field('duration').trim(),deliverable:field('deliverable').trim()}:{})});
    render();setStatus('Fictional publication added to the opportunity feed.');
  }
});
main.addEventListener('click',event=>{
  const control=event.target.closest('button[data-action]');
  if(!control)return;
  const {action,value}=control.dataset;
  if(action==='hero-topic')return searchFromHero(value);
  if(action==='open-composer'){
    document.querySelector('.community-composer').open=true;
    document.querySelector('#communityKind').value=value;
    return document.querySelector('#communityTitle').focus();
  }
  if(action==='membership'){
    const group=peerPosts.find(post=>post.id===value&&post.kind==='Community');
    if(!group)return;
    const people=groupMembers.get(value)||new Map(), viewer=participantKey();
    if(people.has(viewer))people.delete(viewer);
    else people.set(viewer,'Member '+String(101+[...profiles.map(profile=>profile.id),'guest'].indexOf(viewer)));
    groupMembers.set(value,people);render();
    return setStatus(people.has(viewer)?'You joined the community.':'You left the community.');
  }
  if(action==='like-post'){social.toggleLike(value,participantKey());return refreshCommunity(action,value);}
  if(action==='toggle-comments'){
    social.toggleThread(value);refreshCommunity(action,value);
    if(social.openThreads.has(value))document.getElementById('comment-'+value)?.focus();
    return;
  }
  if(action==='community-kind'){communityFilters.kind=value;return refreshCommunity();}
  if(action==='community-save'){
    if(savedOpportunities.has(value))savedOpportunities.delete(value);else savedOpportunities.add(value);
    return refreshCommunity(action,value);
  }
  if(action==='peer-interest'){
    const active=toggleSocial(interested,value);
    refreshCommunity(action,value);
    return setStatus(active?'Interest saved in this demo.':'Interest withdrawn.');
  }
  if(action==='read-alerts'&&selected){
    for(const item of inboxes.get(selected.id)||[])item.read=true;
    render();return setStatus('Notifications marked as read.');
  }
  if(action==='employee-example'){
    fileGeneration++;selected=profiles.find(profile=>profile.id==='C-061');
    draft={...(approved[selected.id]||selected)};render();return setStatus('Showing the active employee example.');
  }
  if(action==='kind'){opportunityFilters.kind=value;return refreshOpportunities();}
  if(action==='preview'){featuredOpportunity=value;refreshOpportunities(action,value);if(matchMedia('(max-width: 790px)').matches)document.querySelector('#opportunityPreview').focus();return;}
  if(action==='save'){
    if(savedOpportunities.has(value)){savedOpportunities.delete(value);setStatus('Opportunity removed from Saved.');}
    else{savedOpportunities.add(value);setStatus('Opportunity saved for this session.');}
    return refreshOpportunities(action,value);
  }
  if(action==='parse'){fileGeneration++;const text=document.querySelector('#privateText').value;if(!text.trim())return setStatus('Paste text to review it.');return privateDraft(text);}
  if(action==='clear'){fileGeneration++;privateText='';workPreferences.delete('private');if(!selected)draft={skills:[],evidence:'',mode:'Any',minimum:0};render();return setStatus('Private CV cleared.');}
  if(action==='withdraw'){
    delete approved[selected.id];for(let i=applications.length-1;i>=0;i--)if(applications[i].profile===selected.id&&applications[i].status!=='Accepted')applications.splice(i,1);
    render();return setStatus('Profile and pending demo applications withdrawn.');
  }
  if(action==='apply'){
    if(!selected||!approved[selected.id]||!jobFor(value)||applications.some(item=>item.job===value&&item.profile===selected.id))return;
    const item={job:value,profile:selected.id,status:'Submitted'};
    applications.push(item);notifyApplicant(item,'status','Application submitted.');render();return setStatus('Demo application submitted.');
  }
  if(action==='accept'){
    const item=applications.find(item=>item.job===value&&item.profile===selected?.id&&item.status==='Offer sent');
    if(!item)return;
    item.status='Accepted';notifyApplicant(item,'status','Offer accepted. Your onboarding is ready.');engagements.push({job:value,profile:item.profile,completed:[]});
    workforceCompany=jobFor(value).company;
    if(location.hash==='#journey')render();else location.hash='journey';
    return setStatus('Demo offer accepted. Your onboarding is ready.');
  }
  if(action==='offer'){
    const item=applications.find(item=>item.job===activeVacancy&&item.profile===value&&approved[value]&&item.status==='Under review');
    if(!item)return;
    item.status='Offer sent';notifyApplicant(item,'offer','New offer received. Open Employee Journey to review it.');render();return setStatus('Demo offer sent.');
  }
  if(action==='review'){
    const item=applications.find(item=>item.job===activeVacancy&&item.profile===value&&approved[value]&&item.status==='Submitted');
    if(item){item.status='Under review';notifyApplicant(item,'status','Application is under review.');}
    render();return setStatus('Application status updated.');
  }
  if(action==='ai')return runAI();
  if(action==='preset'||action==='audit'){
    const desc=document.querySelector('#desc');
    if(action==='preset')desc.value=example;
    auditText=desc.value;auditInput=[auditText,...postingFields.map(([id])=>document.getElementById(id).value)].join('\n');latestAudit=audit(auditInput);
    document.querySelector('#findings').innerHTML=findingsMarkup();
    setStatus('Wording audit updated.');
  }
});
window.addEventListener('hashchange',()=>{
  if(['#main','#opportunitySearch'].includes(location.hash)) return;
  render();main.focus();window.scrollTo(0,0);
});
render();
startGuide({getJobs:()=>allJobs,getPeers:()=>peerPosts,getProfile:()=>selected&&approved[selected.id]});


// The automated player uses isolated, repeatable fictional scenes in its frame.
if(window.parent!==window&&new URLSearchParams(location.search).get('showcase')==='1'){
  window.candidAIteOpenGuide=()=>{
    const button=document.querySelector('#guideToggle');
    if(button.getAttribute('aria-expanded')==='false')button.click();
  };
  window.candidAIteShowcase=scene=>{
    selected=profiles[0];
    draft={...selected};
    for(const id of Object.keys(approved))delete approved[id];
    if(scene.approved){
      for(const {id,skills,evidence,mode,minimum} of profiles.slice(0,3))approved[id]={id,skills,evidence,mode,minimum};
    }
    applications.length=0;
    inboxes.clear();
    engagements.splice(0,engagements.length,{job:'j2',profile:'C-061',completed:['Welcome briefing']});
    if(scene.status){
      const application={job:'j1',profile:selected.id,status:scene.status};
      applications.push(application);
      if(scene.status==='Under review')notifyApplicant(application,'status','Application is under review.');
      if(scene.status==='Offer sent')notifyApplicant(application,'offer','New offer received. Open Employee Journey to review it.');
      if(scene.status==='Accepted')engagements.push({job:'j1',profile:selected.id,completed:['Welcome briefing']});
    }
    activeVacancy='j1';workforceCompany='orbit';
    auditText=scene.audit?'We are looking for applicants from a prestigious university.':'';auditInput=auditText;latestAudit=audit(auditInput);
    history.replaceState(null,'','#'+scene.route);
    render();
    const chat=document.querySelector('#guideToggle');
    if(scene.chat)window.candidAIteOpenGuide();
    else if(chat.getAttribute('aria-expanded')==='true')chat.click();
    if(scene.target)document.querySelector(scene.target)?.scrollIntoView({block:'start',behavior:'instant'});
    else window.scrollTo({top:0,behavior:'instant'});
  };
}
