const stops = [
  {title:'Search for opportunities',route:'jobs',text:'Search by skill, title, or company. Use Jobs, Projects, or Saved to narrow the catalog, and try a work-modality filter.',tryText:'Search Python, preview a result, and save a posting.'},
  {title:'Read a job and check compatibility',route:'job/j1',text:'Open the responsibilities, minimum requirements, preferred experience, benefits, and selection process. Three bars explain employer fit, candidate fit, and mutual fit.',tryText:'Compare the example fit now and the approved-profile fit after setting up a candidate.'},
  {title:'Explore a fixed-term project',route:'job/p1',text:'Projects have a timeline, deliverable, and stipend. You can apply with the same approved fictional profile used for jobs.',tryText:'Find the expected deliverable and compare the suggested jobs and projects.'},
  {title:'Use the Community Feed',route:'community',text:'Discover flyers for jobs, projects, and communities. Like, comment under an alias, or save a post. Filter Company news to read fictional updates.',tryText:'Add a like, expand a comment thread, or read a company update.'},
  {title:'Create or join a community',route:'community',text:'Use Create a community or Post a project call to publish under a demo alias. A community has its own page, membership, and discussion.',tryText:'Create a fictional group, or open the existing Accessible Frontend Lab.',extra:{label:'Open sample community',route:'group/peer-2'}},
  {title:'Browse companies',route:'companies',text:'Open a company profile to see its sector, location, and current jobs and projects.',tryText:'Open Orbit Works and compare a role with its project brief.'},
  {title:'Set up a fictional candidate',route:'candidate',text:'Choose a demo persona, review skills and work preferences, then approve the anonymous profile. The same workspace lets you withdraw it.',tryText:'Approve a persona, then open a role or project to submit an application.'},
  {title:'Review a CV privately',route:'candidate',text:'Try a fictional PDF, DOCX, or TXT file, or paste sample text. The private review stays separate from application scoring and employer discovery.',tryText:'Read a sample CV, inspect the suggested skills, and clear it when finished.'},
  {title:'Track applications and notifications',route:'journey',text:'Check submitted applications, review status, and offers. Turn status and offer alerts on or off, and mark notifications as read.',tryText:'Submit a demo application first so there is activity to follow.'},
  {title:'Publish and audit as an employer',route:'employer',text:'Create a job or project with requirements, benefits, schedule, and selection steps. The wording audit shows rule-based flags and the local classifier. Supported browsers can also try the optional on-device AI example.',tryText:'Load the fictional audit example, then try creating a posting.'},
  {title:'Review candidates and send an offer',route:'employer',text:'Select an opportunity, compare approved anonymous evidence and fit, and move an application to human review before sending a demo offer.',tryText:'Choose the role you applied to, mark the application under review, then send the offer.'},
  {title:'Follow the employee journey',route:'journey',text:'Accept a demo offer, then mark onboarding milestones. You can also open an active employee example without submitting a new application.',tryText:'Accept the offer you sent or choose Try an active employee.'},
  {title:'See the employer’s team',route:'people',text:'Choose a fictional company to see its employees, project collaborators, pending offers, and progress on onboarding.',tryText:'Select the company from the offer you accepted and check the team roster.'},
  {title:'Understand ethics and matching',route:'guide',text:'How It Works explains which CV fields are shared, how fit scores are calculated, and where the prototype uses AI and human review.',tryText:'Read the research policy and compare it with the profile shown to employers.'},
  {title:'Ask the CandidAIte guide',route:'community',text:'The chat searches the demo catalog and points you to roles, projects, communities, news, and application help.',tryText:'Open the chat and try Python projects or How do I apply?',chat:true}
];

const launch=document.querySelector('#tourLaunch'), welcome=document.querySelector('#tourWelcome'), panel=document.querySelector('#tourPanel');
const heading=document.querySelector('#tourTitle'), description=document.querySelector('#tourDescription'), exercise=document.querySelector('#tourExercise');
const count=document.querySelector('#tourCount'), progress=document.querySelector('#tourProgress'), previous=document.querySelector('#tourBack'), next=document.querySelector('#tourNext');
const extra=document.querySelector('#tourExtra');
let index=0;
const seenKey='candidaite-tour-welcome-v1';

function greet(image){
  if(!image||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  image.animate([{transform:'translateY(0)'},{transform:'translateY(-6px) rotate(-10deg)'},{transform:'translateY(0) rotate(5deg)'},{transform:'translateY(0)'}],{duration:580});
}
const chatLog=document.querySelector('#guideConversation');
new MutationObserver(()=>{if(!document.querySelector('#guidePanel').hidden)greet(document.querySelector('.guide-mascot'));}).observe(chatLog,{childList:true});
function remember() {
  try {sessionStorage.setItem(seenKey,'yes');} catch {}
}
function alreadySeen() {
  try {return sessionStorage.getItem(seenKey)==='yes';} catch {return false;}
}
function hideWelcome() {welcome.hidden=true;remember();}
function navigate(route) {
  if(location.hash!=='#'+route)location.hash=route;
}
function display(position, go=true) {
  index=position;
  const stop=stops[index];
  heading.textContent=stop.title;
  description.textContent=stop.text;
  exercise.textContent=stop.tryText;
  count.textContent='Step '+(index+1)+' of '+stops.length;
  progress.value=index+1;progress.max=stops.length;
  previous.disabled=index===0;
  next.textContent=index===stops.length-1?'Finish tour':'Next stop';
  extra.hidden=!(stop.extra||stop.chat);
  extra.textContent=stop.extra?.label||(stop.chat?'Open chat':'');
  if(go)navigate(stop.route);
  greet(panel.querySelector('header img'));
  requestAnimationFrame(()=>heading.focus({preventScroll:true}));
}
function start() {
  hideWelcome();panel.hidden=false;launch.setAttribute('aria-expanded','true');display(0);
}
function close(finished=false) {
  panel.hidden=true;launch.setAttribute('aria-expanded','false');launch.focus({preventScroll:true});
  if(finished)document.querySelector('#status').textContent='Tour complete. You can reopen it from the navigation.';
}
launch.addEventListener('click',()=>panel.hidden?start():close());
document.querySelector('#tourStart').addEventListener('click',start);
document.querySelector('#tourSkip').addEventListener('click',()=>{hideWelcome();launch.focus({preventScroll:true});});
document.querySelector('#tourClose').addEventListener('click',()=>close());
document.querySelector('#tourJump').addEventListener('click',()=>display(index));
previous.addEventListener('click',()=>{if(index>0)display(index-1);});
next.addEventListener('click',()=>index===stops.length-1?close(true):display(index+1));
extra.addEventListener('click',()=>{
  const stop=stops[index];
  if(stop.extra)navigate(stop.extra.route);
  if(stop.chat){
    const chat=document.querySelector('#guideToggle');
    if(chat.getAttribute('aria-expanded')==='false')chat.click();
  }
});
panel.addEventListener('keydown',event=>{if(event.key==='Escape')close();});
welcome.addEventListener('keydown',event=>{if(event.key==='Escape'){hideWelcome();launch.focus({preventScroll:true});}});
if(new URLSearchParams(location.search).get('showcase')==='1'&&window.parent!==window){
  launch.hidden=true;
}else if(!alreadySeen()){welcome.hidden=false;greet(welcome.querySelector('img'));}
