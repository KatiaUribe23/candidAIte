export const companies = [
  {id:'orbit',name:'Orbit Works',sector:'Robotics',place:'Monterrey',description:'Builds adaptable manufacturing tools for small production teams.'},
  {id:'canopy',name:'Canopy Grid',sector:'Climate technology',place:'Mexico City',description:'Helps organizations understand and reduce energy consumption.'},
  {id:'harbor',name:'Harbor Studio',sector:'Digital products',place:'Guadalajara',description:'Designs accessible public-facing digital services.'},
  {id:'field',name:'Fieldnote Health',sector:'Health technology',place:'Puebla',description:'Develops tools that help care teams coordinate their work.'}
];
export const jobs = [
  {id:'j1',company:'orbit',title:'Mechanical Design Associate',mode:'Hybrid',salary:26000,skills:['SolidWorks','Prototyping','Technical writing'],description:'Design and document fixtures for robotic assembly.'},
  {id:'j2',company:'orbit',title:'Robotics Test Technician',mode:'On-site',salary:23000,skills:['Arduino','Python','Prototyping'],description:'Test controller behavior and document hardware findings.'},
  {id:'j3',company:'canopy',title:'Junior Data Analyst',mode:'Remote',salary:28000,skills:['SQL','Python','Data visualization'],description:'Analyze energy usage and communicate results to operations teams.'},
  {id:'j4',company:'harbor',title:'Product Design Associate',mode:'Hybrid',salary:25000,skills:['Figma','Accessibility','User research'],description:'Prototype accessible services and validate them with users.'},
  {id:'j5',company:'field',title:'Frontend Developer',mode:'Remote',salary:32000,skills:['JavaScript','Accessibility','Git'],description:'Build accessible scheduling and coordination tools.'},
  {id:'j6',company:'canopy',title:'Sustainability Research Assistant',mode:'On-site',salary:22000,skills:['Excel','Technical writing','Data visualization'],description:'Build evidence summaries and maintain program data.'}
];
// Projects use a monthly-equivalent stipend for the prototype's comparison.
export const projects = [
  {
    "id": "p1",
    "company": "orbit",
    "title": "Robotic Gripper Test Sprint",
    "mode": "Hybrid",
    "salary": 24000,
    "skills": [
      "SolidWorks",
      "Prototyping",
      "Technical writing"
    ],
    "duration": "4 weeks",
    "description": "Help our robotics team validate a compact gripper for a small assembly cell.",
    "deliverable": "A CAD revision, a repeatable grip test, and a short report comparing two prototypes."
  },
  {
    "id": "p2",
    "company": "canopy",
    "title": "Campus Energy Dashboard",
    "mode": "Remote",
    "salary": 28000,
    "skills": [
      "SQL",
      "Python",
      "Data visualization"
    ],
    "duration": "6 weeks",
    "description": "Turn sample campus utility records into a dashboard for facilities teams.",
    "deliverable": "A reproducible analysis, an interactive dashboard, and a handoff explaining the metrics."
  },
  {
    "id": "p3",
    "company": "harbor",
    "title": "Accessible Booking Prototype",
    "mode": "Hybrid",
    "salary": 23000,
    "skills": [
      "Figma",
      "Accessibility",
      "User research"
    ],
    "duration": "4 weeks",
    "description": "Prototype an appointment flow that works with keyboard navigation and screen readers.",
    "deliverable": "A clickable prototype, two test scripts, and a summary of accessibility findings."
  },
  {
    "id": "p4",
    "company": "field",
    "title": "Care Team Handoff Toolkit",
    "mode": "Remote",
    "salary": 30000,
    "skills": [
      "JavaScript",
      "Accessibility",
      "Git"
    ],
    "duration": "5 weeks",
    "description": "Build a small browser tool for documenting fictional shift handoffs.",
    "deliverable": "A deployed prototype with accessible forms, a README, and a tested handoff scenario."
  }
];
export const profiles = [
  {id:'C-084',label:'Andrea Luna',path:'Robotics portfolio',skills:['SolidWorks','Prototyping','Technical writing'],evidence:'Built and tested two iterations of a robotic gripper and documented the results.',mode:'Hybrid',minimum:24000},
  {id:'C-127',label:'Alex Rivera',path:'Self-taught data analyst',skills:['SQL','Python','Data visualization','Excel'],evidence:'Analyzed public energy data and wrote a reproducible dashboard.',mode:'Remote',minimum:26000},
  {id:'C-042',label:'Sam Ellis',path:'Career changer',skills:['Figma','Accessibility','User research','JavaScript'],evidence:'Prototyped a scheduling tool and tested it with keyboard-only navigation.',mode:'Hybrid',minimum:23000},
  {id:'C-061',label:'Taylor Cruz',path:'Community project contributor',skills:['Arduino','Python','Prototyping','Git'],evidence:'Built an open-source greenhouse controller and logged sensor failures.',mode:'On-site',minimum:22000},
  {id:'C-109',label:'Riley Santos',path:'Independent frontend developer',skills:['JavaScript','Accessibility','Git','Figma'],evidence:'Developed an accessible volunteer signup form and tested focus order.',mode:'Remote',minimum:27000}
];
export const vocabulary = [...new Set(jobs.flatMap(job => job.skills))];
export const normalize = value => value.trim().toLowerCase();
export function match(profile, job) {
  const available = new Set(profile.skills.map(normalize));
  const required = [...new Map(job.skills.map(skill => [normalize(skill), skill])).values()];
  const matched = required.filter(skill => available.has(normalize(skill)));
  const missing = required.filter(skill => !available.has(normalize(skill)));
  const employer = required.length ? Math.round(100 * matched.length / required.length) : null;
  const mode = profile.mode === 'Any' || profile.mode === job.mode;
  const salary = job.salary >= profile.minimum;
  const candidate = 50 * Number(mode) + 50 * Number(salary);
  return {employer,candidate,mutual:employer === null ? null : Math.round(Math.sqrt(employer * candidate)),matched,missing,mode,salary};
}
export const auditRules = [
  [/\b(young|digital native|recent graduates only)\b/i,'Age proxy','Name the competency and the work it supports.'],
  [/\b(prestigious university|elite university|top[- ]tier(?: school| university)?)\b/i,'School prestige','Specify the qualification or equivalent evidence needed for the role.'],
  [/\b(native (?:English|Spanish) speaker|mother tongue)\b/i,'Origin or language proxy','Describe the required working proficiency and task.'],
  [/\b(male candidates|female candidates|men only|women only)\b/i,'Gender restriction','Describe the essential duties and applicable qualifications.']
];
export const audit = text => auditRules.flatMap(([rule,reason,suggestion]) => {
  const hit = text.match(rule);
  return hit ? [{phrase:hit[0],reason,suggestion}] : [];
});
export function extractSkills(text) {
  const folded = normalize(text);
  return vocabulary.filter(skill => {
    const value = normalize(skill);
    let index = folded.indexOf(value);
    while (index !== -1) {
      const before = folded[index - 1] || ' ';
      const after = folded[index + value.length] || ' ';
      if (!/[\p{L}\p{N}_]/u.test(before) && !/[\p{L}\p{N}_]/u.test(after)) return true;
      index = folded.indexOf(value, index + value.length);
    }
    return false;
  });
}

// Small supervised text classifier for a second, independent wording review.
const training = {
  review: [
    'Young energetic applicants under thirty', 'Digital natives and youthful staff',
    'Recent graduates only no older applicants', 'Prefer graduates from a prestigious university',
    'Only elite schools and top tier universities', 'Candidates from a famous university',
    'Native English speaker only', 'Spanish mother tongue preferred',
    'Only men should apply male candidates', 'Female candidates only women preferred',
    'Must look young and energetic', 'Native speaker from the United States'
  ],
  relevant: [
    'Document successful tests and write project reports', 'Design assembly fixtures and test prototypes',
    'Explain technical decisions in professional English', 'Use Spanish to respond to customer support requests',
    'Demonstrate relevant skills through projects or experience', 'Provide a relevant degree or equivalent work',
    'Operate manufacturing equipment safely', 'Work hybrid in Monterrey',
    'Build an accessible interface and validate the focus order', 'Use SQL to interpret energy records',
    'Analyze requirements and share written findings', 'Demonstrate task proficiency through a work sample'
  ]
};
const words = text => normalize(text).match(/[a-z]{3,}/g) || [];
const trained = Object.entries(training).map(([label, examples]) => {
  const counts = new Map();
  const tokens = examples.flatMap(words);
  for (const word of tokens) counts.set(word, (counts.get(word) || 0) + 1);
  return {label,counts,total:tokens.length};
});
const trainingVocabulary = new Set(trained.flatMap(model => [...model.counts.keys()]));
export function learnedReview(text) {
  return text.split(/[.!?\n]+/).map(sentence => sentence.trim()).filter(Boolean).slice(0,20).flatMap(sentence => {
    const tokens = words(sentence).filter(word => trainingVocabulary.has(word));
    if (tokens.length < 2) return [];
    const [review, relevant] = trained.map(model => tokens.reduce((score, token) =>
      score + Math.log(((model.counts.get(token) || 0) + 1) / (model.total + trainingVocabulary.size)), 0));
    return review - relevant > Math.log(2) ? [sentence] : [];
  });
}
