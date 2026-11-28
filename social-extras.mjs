import {normalize, match} from './demo-data.mjs';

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
  const topicTerms=prompt=>normalize(prompt).match(/[a-z0-9+#]+/g)||[];
  const excluded=new Set(['what','about','show','find','with','for','the','and','any','some','work','job','jobs','project','projects','roles','community','communities','skills','me','my','are','can','recommend','suggest','news','company','of','a','an','in','to','please','match','matches','best','fit','which','suit','available','good']);
  const wordsOf=prompt=>topicTerms(prompt).filter(word=>!excluded.has(word));
  const routes={
    apply:{label:'Open Candidate Desk',url:'#candidate'},
    journey:{label:'Open Employee Journey',url:'#journey'},
    employer:{label:'Open Employer Desk',url:'#employer'},
    community:{label:'Open Community Feed',url:'#community'},
    jobs:{label:'Open Opportunities',url:'#jobs'}
  };
  function matchesQuery(text, terms){const tokens=new Set(topicTerms(text));return terms.every(term=>tokens.has(term));}
  function answer(prompt) {
    const query=normalize(prompt);
    if(/\b(apply|application|applications|notification|notifications|offer)\b/.test(query))return ['Approve a fictional profile in Candidate Desk, then open an opportunity and submit a demo application. Check Candidate Desk or Employee Journey for status changes and offers.',[routes.apply,routes.journey]];
    if(/\b(create|publish|post)\b/.test(query))return ['Create a community or post a project call from Community Feed using a demo alias. Use Employer Desk to publish a fictional company vacancy.',[routes.community,routes.employer]];
    if(/\b(privacy|anonymous|cv|resume)\b/.test(query))return ['The demo keeps private CV review separate from matching. Feed comments use demo aliases and stay in this tab. Use fictional information in posts and messages.',[routes.apply,routes.community]];
    if(/\b(news|updates)\b/.test(query))return ['Choose Company news in Community Feed for fictional updates from Orbit Works, Canopy Grid, and Harbor Studio.',[routes.community]];
    const community=/\b(community|communities|group|groups)\b/.test(query);
    const projects=/\b(project|projects|collaborate|collaborators)\b/.test(query);
    const jobsOnly=/\b(job|jobs|vacancy|vacancies|role|roles)\b/.test(query);
    if(community){
      const found=getPeers().filter(post=>post.kind==='Community'&&matchesQuery([post.title,post.description,...post.skills].join(' '),wordsOf(prompt))).slice(0,3);
      return found.length?['Try these fictional communities:',found.map(post=>({label:post.title,url:'#group/'+post.id}))]:['I did not find a community for that topic. Try Accessibility or browse all communities.',[routes.community]];
    }
    const profile=getProfile(), terms=wordsOf(prompt);
    const list=getJobs().filter(item=>{
      const allowed=projects===jobsOnly || (projects ? Boolean(item.duration) : !item.duration);
      return allowed&&matchesQuery([item.title,item.description,item.mode,...item.skills].join(' '),terms);
    });
    if(profile)list.sort((a,b)=>(match(profile,b).mutual??-1)-(match(profile,a).mutual??-1));
    if(list.length&&(projects||jobsOnly||terms.length&&list.length<getJobs().length)){
      const peerCalls=projects?getPeers().filter(post=>post.kind==='Project'&&matchesQuery([post.title,post.description,...post.skills].join(' '),terms)): [];
      return [profile?'Here are catalog results, ordered by fit for your approved fictional profile.':'Here are results from the fictional catalog.',[...list.slice(0,3).map(item=>({label:item.title,url:'#job/'+item.id})),...(peerCalls.length?[{label:'Explore peer project calls',url:'#community'}]:[])]];
    }
    return ['I can search the fictional catalog, point you to communities and company news, or explain the application process. Try “Python projects” or “How do I apply?”',[routes.jobs,routes.community]];
  }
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
  function send(text){
    if(!text)return;
    message(text,true);
    const [reply,links]=answer(text);message(reply,false,links);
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
  message('Hi! I can help you find demo opportunities or explain where to apply.',false);
}
