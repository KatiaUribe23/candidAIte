const tracks={
  employee:{
    title:'Employee demo',
    intro:'From skills-first discovery to your first milestone on a fictional team.',
    scenes:[
      {title:'Find an opportunity',route:'jobs',caption:'Search the catalog by skill, company, or title. Filter jobs, projects, and saved posts.',target:'.visual-hero'},
      {title:'Discover through the community',route:'community',caption:'Flyers bring jobs, projects, communities, and company news into one feed. Posts support likes and anonymous comments.',target:'#communityPosts'},
      {title:'Approve an anonymous profile',route:'candidate',caption:'Your approved skills and evidence can be compared. CV review and private work preferences are separate.',target:'#profileForm',approved:true},
      {title:'Check two-way compatibility',route:'job/j1',caption:'Compare employer, candidate, and mutual fit. The role explains its requirements, schedule, and benefits.',target:'.role-application',approved:true},
      {title:'Review an offer',route:'journey',caption:'Employee Journey shows the application status and your offer notification. Accepting a demo offer starts onboarding.',target:'.application-row',approved:true,status:'Offer sent'},
      {title:'Track onboarding',route:'journey',caption:'The accepted offer appears with team details and onboarding milestones. Your progress is visible in the fictional company roster.',target:'.journey-card',approved:true,status:'Accepted'},
      {title:'Ask the catalog guide',route:'community',caption:'The chat can look up Python projects, find communities, or explain the application process.',chat:true}
    ]
  },
  employer:{
    title:'Employer demo',
    intro:'From a clearer job post to a skills-based review and the people dashboard.',
    scenes:[
      {title:'Create a publication',route:'employer',caption:'Choose a job or project and define requirements, benefits, schedule, and selection steps.',target:'#vacancyForm'},
      {title:'Audit the language',route:'employer',caption:'The wording audit flags a fictional phrase about university prestige and offers an alternative based on demonstrated skills.',audit:true,target:'#findings'},
      {title:'Compare anonymous talent',route:'employer',caption:'Review approved candidates using skills, evidence, and the three fit scores.',approved:true,target:'.table'},
      {title:'Review a submitted application',route:'employer',caption:'A human reviewer moves the application under review. The applicant sees the change in their notifications.',approved:true,status:'Under review',target:'#vacancy'},
      {title:'Send a demo offer',route:'employer',caption:'The employer sends a fictional offer. The candidate decides whether to accept it and share their demo name.',approved:true,status:'Offer sent',target:'#vacancy'},
      {title:'Check the people dashboard',route:'people',caption:'The accepted offer appears in the roster, with a team, work setup, and onboarding progress.',approved:true,status:'Accepted',target:'.workspace-org'},
      {title:'Ask the catalog guide',route:'employer',caption:'The chat can explain project posting, anonymous profiles, and where to find company updates.',chat:true}
    ]
  }
};
const key=new URLSearchParams(location.search).get('track')==='employer'?'employer':'employee', track=tracks[key];
const frame=document.querySelector('#showcaseFrame'), chapters=document.querySelector('#showcaseChapters'), play=document.querySelector('#showcasePlay');
const previous=document.querySelector('#showcasePrevious'), next=document.querySelector('#showcaseNext'), seek=document.querySelector('#showcaseSeek');
const caption=document.querySelector('#showcaseCaption'), captions=document.querySelector('#showCaptions');
let index=0,timer,playing=false,ready=false;
document.querySelector('#showcaseTitle').textContent=track.title;
document.querySelector('#showcaseIntro').textContent=track.intro;
seek.max=track.scenes.length-1;
document.querySelector('nav a[href="?track='+key+'"]').setAttribute('aria-current','page');
for(const [i,scene] of track.scenes.entries()){
  const item=document.createElement('li'), button=document.createElement('button');
  button.type='button';button.textContent=scene.title;button.addEventListener('click',()=>{pause();show(i);});item.append(button);chapters.append(item);
}
function pause(){
  clearTimeout(timer);playing=false;play.textContent=index===track.scenes.length-1?'Replay':'Play';
}
function schedule(){
  clearTimeout(timer);
  if(playing)timer=setTimeout(()=>index===track.scenes.length-1?pause():show(index+1),8800);
}
function show(position){
  index=position;
  const scene=track.scenes[index];
  document.querySelector('#showcaseCount').textContent='Scene '+(index+1)+' of '+track.scenes.length;
  document.querySelector('#sceneTitle').textContent=scene.title;
  document.querySelector('#sceneDescription').textContent=scene.caption;
  seek.value=index;
  seek.setAttribute('aria-valuetext',scene.title);
  previous.disabled=index===0;
  next.disabled=index===track.scenes.length-1;
  for(const [i,chapter] of [...chapters.querySelectorAll('button')].entries()){
    if(index===i)chapter.setAttribute('aria-current','step');else chapter.removeAttribute('aria-current');
  }
  if(ready)frame.contentWindow.candidAIteShowcase(scene);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)caption.querySelector('img').animate([{transform:'translateY(0)'},{transform:'translateY(-5px) rotate(-10deg)'},{transform:'translateY(0)'}],{duration:550});
  if(!playing)play.textContent=index===track.scenes.length-1?'Replay':'Play';
  schedule();
}
function setCaptions(visible){caption.hidden=!visible;captions.setAttribute('aria-pressed',String(visible));}
show(0);
function startPlayer(){
  if(ready || typeof frame.contentWindow.candidAIteShowcase!=='function')return;
  ready=true;playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  play.textContent=playing?'Pause':'Play';show(index);
}
frame.addEventListener('load',startPlayer);
startPlayer();
play.addEventListener('click',()=>{
  if(playing){pause();return;}
  playing=true;play.textContent='Pause';
  if(index===track.scenes.length-1)show(0);else schedule();
});
previous.addEventListener('click',()=>{pause();show(index-1);});
next.addEventListener('click',()=>{pause();show(index+1);});
seek.addEventListener('input',()=>{pause();show(Number(seek.value));});
document.querySelector('#hideCaption').addEventListener('click',()=>setCaptions(false));
captions.addEventListener('click',()=>setCaptions(caption.hidden));
document.querySelector('#showcaseChat').addEventListener('click',()=>{pause();if(ready)frame.contentWindow.candidAIteOpenGuide();});
