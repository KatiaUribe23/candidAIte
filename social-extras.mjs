import {createCatalogAgent} from './catalog-agent.mjs?v=1';

export const companyNews = [
  {id:'news-orbit',company:'orbit',title:'Orbit Works opens a prototype test bench',description:'The fictional robotics team is opening a dedicated bench for testing grippers, fixtures and sensors.',update:'The bench includes shared tools and weekday testing slots. The team will publish sample measurements so applicants can see how results are documented.',skills:[]},
  {id:'news-canopy',company:'canopy',title:'Canopy Grid shares a practice energy dataset',description:'The fictional climate technology team prepared a sample set of campus meter readings for its community.',update:'The dataset is designed to illustrate missing readings and weekly usage patterns. The Campus Energy Dashboard project uses the same scenario.',skills:[]},
  {id:'news-harbor',company:'harbor',title:'Harbor Studio starts an accessibility review series',description:'The fictional design team will review keyboard navigation and plain-language forms in short peer sessions.',update:'Each session focuses on one task and ends with a checklist of changes participants can try on their own projects.',skills:[]}
];
const exampleLikes = {'j1':7,'peer-1':5,'peer-2':3,'news-orbit':4,'news-canopy':2};
const exampleComments = {
  'j1':[{author:'Peer 412',text:'Can a personal CAD project count as a work sample?'}],
  'peer-1':[{author:'Peer 286',text:'I can help document the humidity calibration process.'}],
  'news-orbit':[{author:'Peer 507',text:'The shared measurement examples would be useful for a test plan.'}]
};

export function createSocialState() {
  const likes=new Map(), comments=new Map(), openThreads=new Set();
  const thread=id=>comments.get(id)||exampleComments[id]||[];
  return {
    liked(id,viewer){return likes.get(id)?.has(viewer)||false;},
    likeCount(id){return (exampleLikes[id]||0)+(likes.get(id)?.size||0);},
    toggleLike(id,viewer){
      const reactions=likes.get(id)||new Set();
      if(reactions.has(viewer))reactions.delete(viewer);else reactions.add(viewer);
      likes.set(id,reactions);
    },
    thread,
    openThreads,
    toggleThread(id){if(openThreads.has(id))openThreads.delete(id);else openThreads.add(id);},
    postComment(id, author, content){
      comments.set(id,[...thread(id),{author,text:content}]);openThreads.add(id);
    }
  };
}

export function startGuide({getJobs,getPeers,getProfile}) {
  const toggle=document.querySelector('#guideToggle'), panel=document.querySelector('#guidePanel');
  const log=document.querySelector('#guideConversation'), input=document.querySelector('#guideQuestion');
  const engine=document.querySelector('#guideEngine'), enable=document.querySelector('#enableGuideAI');
  const agent=createCatalogAgent({getJobs,getPeers,getProfile,onFallback:()=>{
    engine.textContent='Local AI agent · Gemini response unavailable';
    enable.hidden=false;enable.disabled=false;
  }});
  enable.addEventListener('click',async()=>{
    enable.disabled=true;engine.textContent='Checking on-device Gemini…';
    try{
      if(await agent.enableGemini()){
        engine.textContent='Gemini Nano · on-device agent';enable.hidden=true;return;
      }
      engine.textContent='Local AI agent · Gemini unavailable on this device';
    }catch{
      engine.textContent='Local AI agent · Gemini could not start';
    }
    enable.disabled=false;
  });
  function message(text, outgoing, links=[]) {
    const row=document.createElement('div');
    row.className='guide-message'+(outgoing?' outgoing':'');
    const bubble=document.createElement('p');bubble.textContent=text;row.append(bubble);
    if(links.length){
      const choices=document.createElement('div');choices.className='guide-links';
      for(const item of links){const anchor=document.createElement('a');anchor.href=item.url;anchor.textContent=item.label;choices.append(anchor);}
      row.append(choices);
    }
    log.append(row);log.scrollTop=log.scrollHeight;
  }
  let replies=Promise.resolve();
  function send(text){
    if(!text)return;
    message(text,true);
    replies=replies.then(async()=>{
      const [reply,links]=await agent.respond(text);
      message(reply,false,links);
    }).catch(()=>message('Try again with a skill, a role, or “¿Cómo me postulo?”.',false));
  }
  function open(visible){
    panel.hidden=!visible;toggle.setAttribute('aria-expanded',String(visible));
    if(visible) input.focus();else toggle.focus();
  }
  toggle.addEventListener('click',()=>open(panel.hidden));
  panel.querySelector('button[data-close-guide]').addEventListener('click',()=>open(false));
  panel.addEventListener('keydown',event=>{if(event.key==='Escape')open(false);});
  panel.querySelector('form').addEventListener('submit',event=>{event.preventDefault();send(input.value.trim());input.value='';});
  for(const control of panel.querySelectorAll('button[data-prompt]'))control.addEventListener('click',()=>send(control.dataset.prompt));
  log.addEventListener('click',event=>{if(event.target.closest('a'))open(false);});
  message('Hi! Ask me in English or Spanish about jobs, projects, communities, or how to apply.',false);
}
