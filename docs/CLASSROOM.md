# CandidAIte classroom submission

CandidAIte is a recruitment technology startup concept in the employment and HR technology sector. Its goal is to make relevant skills visible without exposing information that can invite bias during screening. The CandidAIte wordmark and demo company monograms are implemented in the web interface.

## How to test the prototype

1. Open Candidate Desk, select a fictional applicant, review their project evidence, and approve the profile. Repeat for another persona to populate comparison.
2. Open the Opportunity Feed and choose Jobs or Projects. Preview a posting, save it for the current session, and open the detail page to apply. Full details include team, schedule, responsibilities, minimum requirements, preferred experience, benefits or project support, and selection steps. Project briefs also include a timeline, expected deliverable, and monthly-equivalent stipend.
3. In Employer Desk, select the role or project, compare approved anonymous profiles, mark the application under review, and send a demo offer. In Employee Journey, accept the offer and mark an onboarding milestone. In People Dashboard, select the company and confirm the new employee or project collaborator appears with their progress.
4. Load the biased wording example. Review the four rule-based flags and the separate learned wording check. On a supported Chrome installation, compare those flags to the optional on-device model's suggestions.
5. In Candidate Desk, open a local CV or paste text. Review or correct the skills in the private workspace. Clear the workspace when finished.

Catalog edits, profile approvals, and demo applications reset on reload. Companies and candidates are fictional. Text-based PDF, DOCX, and plain text are handled in the browser. Scanned-only PDFs require pasted text. The demo does not publish or score private CV drafts. Candidate Desk work interests, earliest availability, weekly hours and preferred engagement are private session fields. They appear in Employee Journey and do not feed matching. Accepting an offer explicitly shares the fictional persona’s name with the demo company roster. Company switching is part of the simulation and does not represent production access controls. PDF.js and Mammoth are loaded from pinned package CDN URLs. Use the paste path when their downloads are unavailable.

## How decisions are supported

Employer fit measures how many unique essential skills match the approved profile. Candidate fit uses salary and modality equally. Mutual fit is the geometric mean. Scores are illustrative and do not automatically accept or reject. Employer-side wording flags encourage human judgment and focus on age, school prestige, language origin proxies, and gender restrictions. See the [CV screening policy](cv-screening-policy.md) for research, limitations, and paired-test design.

## AI disclosure

- **Development:** OpenAI Codex helped analyze the proposal, design and build the workflow, summarize research, and write checks and documentation. The team asked Codex to redesign the prototype in English, connect candidate and employer flows, use fictional data, and justify the résumé policy with evidence.
- **Prototype, always available:** A local supervised multinomial Naive Bayes text classifier compares wording with 24 hand-written fictional training examples. It flags sentences for human review. The model uses English word counts with Laplace smoothing and a conservative ratio threshold. It can miss bias or flag appropriate wording. It neither evaluates applicants nor changes compatibility scores.
- **Prototype, optional generative AI:** The optional Chrome Prompt API uses an on-device Gemini Nano model to review a fixed fictional job ad. The instruction asks it to cite potentially exclusionary phrases, explain why they matter, and propose job-relevant rewrites in under 140 words. The prompt prohibits hiring decisions and legal claims. Output is advisory. Device and browser compatibility determine availability.
- **Independent components:** The four wording rules and compatibility scores are deterministic JavaScript. PDF.js and Mammoth are document parsers. GitHub and GitHub Pages support version control and hosting.

## Ethical analysis

A rights-based ethical perspective emphasizes privacy, autonomy and equal treatment. A Kantian deontological approach treats candidates as people entitled to explanations and meaningful control over disclosure. These principles are reflected in an approval step, withdrawal, and the separation of private CV review from employer workflows. A possible tradeoff is that removing context may erase evidence of achievement or prevent reviewers from recognizing barriers. The prototype retains the evidence of work while limiting identifying detail and calls for paired and broader evaluation before real deployment.

## Startup plan and potential impact

Start with an employer-sponsored pilot using agreed, job-relevant criteria. Candidate access remains free. Employer subscriptions could fund workflow and reporting features. University or social-impact grants could support the first accessibility and fairness evaluation. Candidates cannot pay to improve their ranking, and candidate data is excluded from the revenue model. Potential impact includes improving visibility for self-taught applicants, career changers, and people without prestigious credentials. A pilot would measure unexplained differences in shortlisting among comparably qualified profiles, correction rates, and candidate understanding.

## Organization and submission materials

Proposed functions: Product & Research, Engineering, Design & Accessibility, and Business & Partnerships. The team can assign actual owners based on its membership. The [project journal](../JOURNAL.md) records work and credits. Attach the original brainstorming board, the team's actual role assignments, and meeting photos or screenshots from the team. These are team evidence and should be supplied from the actual project process.

Suggested brainstorming board to complete with the team: unequal access to hiring, barriers to accessible internships, and opaque job requirements. For each idea, list who is affected, where AI could help, and a foreseeable ethical harm. Mark which idea the team chose and why.


## Community feed and notifications

Community Feed includes company job and project posts plus anonymous participant project calls and communities. Open **Create an anonymous call** to add fictitious details, skills and time commitment. Posts have original, responsive flyers. Save a post, appreciate it, or register interest in a project call within the session. Select **Create a community** to publish a group as an anonymous participant. Open its page to join or leave and post in the discussion under an alias. With an approved fictional profile, **Best skill overlap** ranks posts by the percentage of listed skills present in that profile. This is a discovery aid. Use the job or project detail for employer fit, candidate fit, and mutual fit.

The fit bars pair color with labels. Low fit is below 50%, medium is 50–84%, high is 85–100%, and 100% is marked as a perfect score against the current criteria. The recommendations list jobs and projects separately.

Candidate Desk and Employee Journey show in-app application notifications. Each fictional persona can choose whether to receive status updates or new offers and can mark notifications as read. The feed and notifications are browser-tab simulations.

## Feed interactions and CandidAIte guide

Select **Like** to react or **Comment** to open a post thread. Comments use fictional aliases. **Company news** filters the feed to expandable fictional updates. The chat uses a local bilingual text classifier to route requests to catalog search, community search, and application help. Supported browsers can enable Gemini Nano for on-device routing. Both paths return links from the demo catalog. Chat messages, new comments, and reactions stay in the tab.

## Guided walkthroughs

Interactive testing offers a 15-stop tour linking to the catalog, fit scores, community, company directory, candidate profile and private CV review, applications, employer audit, employee journey, roster, ethics guide, and chat. Two seven-scene automated players demonstrate the employee and employer flows with repeatable fictional snapshots, captions, chapter navigation, and a chat entry. See the README for entry links.

Try “¿Qué proyectos de Python hay?”, “Busco una comunidad de accesibilidad”, or “How do I apply?”. **Enable Gemini Nano** checks browser and device support. The local agent stays available if Gemini cannot start or answer.

## Fictional CV testing and anonymized preview

The README links to each fictional PDF and a ZIP. In Candidate Desk, download a sample, upload it under Open a local file, and inspect Employer view preview. The four blur blocks are placeholders for omitted identity fields. The private file is not displayed in the employer workspace. Approved fictional profiles use the same redaction function for preview and employer comparison. Review free text for identifiers that are not recognized by the prototype.
