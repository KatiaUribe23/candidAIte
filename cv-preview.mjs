export const sampleCvs = [
  {
    "id": "C-084",
    "slug": "c-084-andrea-luna",
    "name": "Andrea Luna",
    "school": "Alder Coast Institute of Technology",
    "team": "Northwind Robotics Lab",
    "location": "Monterrey, Mexico"
  },
  {
    "id": "C-127",
    "slug": "c-127-alex-rivera",
    "name": "Alex Rivera",
    "school": "Juniper Open Learning Studio",
    "team": "Open Meter Practice Group",
    "location": "Mexico City, Mexico"
  },
  {
    "id": "C-042",
    "slug": "c-042-sam-ellis",
    "name": "Sam Ellis",
    "school": "Cedarbridge Continuing Studies Center",
    "team": "Common Path Design Circle",
    "location": "Guadalajara, Mexico"
  },
  {
    "id": "C-061",
    "slug": "c-061-taylor-cruz",
    "name": "Taylor Cruz",
    "school": "Redwood Basin Technical College",
    "team": "Open Greenhouse Workshop",
    "location": "Puebla, Mexico"
  },
  {
    "id": "C-109",
    "slug": "c-109-riley-santos",
    "name": "Riley Santos",
    "school": "Lumen Valley Learning Collective",
    "team": "Civic Forms Workshop",
    "location": "Querétaro, Mexico"
  }
];
const identifiers=sampleCvs.flatMap(sample=>[sample.name,sample.school,sample.team,sample.location]);
const escapeRegExp=text=>text.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const knownIdentity=new RegExp(identifiers.map(escapeRegExp).join('|'),'gi');

function clean(value) {
  return String(value||'')
    .replace(/\bhttps?:\/\/\S+|\bwww\.\S+|\b(?:linkedin\.com|github\.com|x\.com|instagram\.com)\/\S+/gi,'[redacted]')
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi,'[redacted]')
    .replace(/(?<!\d)\+?\d(?:[\s().-]*\d){7,14}(?!\d)/g,'[redacted]')
    .replace(knownIdentity,'[redacted]').trim();
}
export function employerProjection(profile) {
  return {
    id:profile.id,
    skills:[...new Set(profile.skills.map(clean).map(skill=>skill.replace(/\s*\[redacted\]\s*/gi,' ').trim()).filter(Boolean))],
    evidence:clean(profile.evidence),
    mode:profile.mode,
    minimum:profile.minimum
  };
}
