# CandidAIte Technical Dossier

## Architecture and scope

Architecture, application workflows, and deployment · November 29, 2026

CandidAIte is a static web application hosted on GitHub Pages. The host serves HTML, CSS, JavaScript modules and assets. The browser renders views, applies business rules, extracts text from résumés and manages recruitment state. The reviewed release requires no application API, remote database or application credentials.

### Execution flow

> GitHub Pages → static files → browser → hash routes and UI events → in-memory state → updated view.
> Browser → PDF.js or Mammoth CDN on file import. Browser → built-in LanguageModel when explicitly enabled on a compatible device.
Seed data is exported as JavaScript objects. At startup, the main module combines jobs and projects with their detailed descriptions. Search, navigation, form submissions and button actions update the current state and re-render the relevant screen. The candidate, employer and community participant roles are simulated within the same tab.

### Three ways to use the prototype

- Interactive testing. Create fictional opportunities, review profiles and test applications. Changes belong to the open app instance.
- Guided demos. Two HTML players show prepared candidate and employer scenes in an iframe of the application.
- Video showcase. A separate static MP4 presents a walkthrough. Its playback controls are independent of the app state.

### Deployment boundaries

Reloading resets simulated business data. Account authentication, real submissions, push notifications, multiuser collaboration and employer access to another person's uploaded file are outside the deployed prototype. Use fictional test data.

- [Live demo](https://katiauribe23.github.io/candidAIte/)
- [Repository and documentation](https://github.com/KatiaUribe23/candidAIte)

## Frontend and navigation

### Interface modules

- index.html contains the navigation, main region, footer, status messages, welcome prompt, guided tour and chatbot.
- demo.css defines banners, animated gradients, typography, cards, fictional company marks, flyers, meters, responsive layouts and reduced-motion styles.
- demo.mjs maps URL fragments to view functions, updates aria-current and delegates UI events through data-action attributes. Views escape dynamic strings or assign them using textContent as appropriate.

### Route map

| Route | Screen and behavior |
| --- | --- |
| #jobs | Search, filters, saved opportunities, quick preview and recommendations. |
| #companies · #company/:id | Company directory and details, including sector, location and postings. |
| #job/:id | Full job description or company project brief. |
| #community · #group/:id | Social feed and a community page with membership and discussion. |
| #candidate · #journey | Résumé review, fictional profile, applications, alerts and onboarding. |
| #employer · #people | Posting, wording audit, application review, offers and company roster. |
| #guide | Product workflow, ethics, research and help links. |
Hash routes support direct links. The app preserves the current selection and module state during internal navigation. Rendering business data does not require HTTP queries. Status announcements communicate action outcomes, and selected interactions restore focus after rendering.

- [Frontend module](https://github.com/KatiaUribe23/candidAIte/blob/gh-pages/demo.mjs)

## Catalog and compatibility

### Opportunity discovery

The seeded catalog includes six jobs and four projects. Search matches title, skill and company text. Jobs, Projects and Saved filters distinguish the listing types, and a separate work-mode filter narrows results. A quick preview links to the full posting. Each company page groups its own openings and projects under its fictional identity.

Detailed postings show work mode, compensation, schedule, team, responsibilities, minimum requirements, preferred qualifications, benefits and selection steps. Projects add duration and deliverable, with a monthly-equivalent stipend for comparison. Recommendations group related jobs and projects. The app can show an illustrative fit before a fictional profile is approved.

### Three compatibility measures

- Employer fit. Round 100 × matched essential skills ÷ unique essential skills. Matching trims whitespace and ignores letter case. With no essential skills, employer and mutual fit are unavailable.
- Candidate fit. Award 50 points for a matching work mode or a preference of Any. Award another 50 points if compensation meets the candidate's stated minimum.
- Mutual fit. Round the square root of employer fit × candidate fit. Three out of four skills and both preferences produce 87%. The same skills and one preference produce 61%.
- Display. Below 50 is low, 50 to 84 is medium and 85 or above is high. A score of 100 indicates a perfect match on the displayed criteria. Meters use text alongside color.
The formula uses essential skills, work mode and compensation. School, identity, contact details, free-form interests and availability do not enter the calculation. Scores inform the review. The application state changes through explicit user actions.

- [Catalog data and match function](https://github.com/KatiaUribe23/candidAIte/blob/gh-pages/demo-data.mjs)

## Résumé review and privacy

### Two separate workflows

- Private review. Selecting a file or pasting text deselects the fictional persona and opens a private draft. Draft text is capped at 40,000 characters. Skill extraction looks for known catalog terms using word boundaries.
- Fictional profile. Choose one of five personas and edit its skills, evidence and preferences. Approval saves a projection that requires at least one skill and meaningful evidence. Only an approved fictional persona can apply.

### File handling and data projection

- TXT uses File.text. DOCX loads Mammoth 1.11.0 from esm.sh and extracts plain text. PDF loads PDF.js 5.4.624 and its worker from jsDelivr and concatenates page text. The maximum file size is 8 MiB and PDFs are limited to 20 pages. Scans without a text layer require pasted text or a text-based file.
- employerProjection returns id, skills, evidence, mode and minimum. It removes recognized URLs, email addresses, phone numbers and known identifiers from the five sample CVs in the text fields. Four blurred placeholders represent omitted fields. Employer comparison shows the approved ID, skills and evidence, and the fit calculation uses the relevant preferences.
- A generation counter discards outdated asynchronous file reads when the user switches files or personas. Clear private CV removes the private text and associated work preferences.
CDN requests fetch parser code and the PDF worker. The browser reads the file bytes locally. Pattern-based redaction can miss unfamiliar names or affiliations in free text. Test with fictional CVs. The private draft is excluded from employer discovery and application scoring.

- [Employer projection and sample records](https://github.com/KatiaUribe23/candidAIte/blob/gh-pages/cv-preview.mjs)
- [CV screening policy](https://github.com/KatiaUribe23/candidAIte/blob/main/docs/cv-screening-policy.md)

## Recruitment and employee journey

### Posting and review

Employer Desk creates a job or project for a fictional company. The form requires a title, description and essential skills. Projects also require a duration and deliverable. The posting enters the tab's catalog and can be found through filters. The wording audit reviews posting text and offers alternatives. Employer Desk compares approved profiles by ID and lists applications for the selected opportunity.

### Application state machine

> Approved fictional profile → Submitted → Under review → Offer sent → Accepted → onboarding record.
- Submitted requires an approved fictional profile and a valid posting. The app checks the profile and posting pair to prevent duplicates.
- Under review requires a submitted application and an approved profile. Offer sent requires the same approved profile and an application under review.
- Accepted requires the candidate to accept a pending offer. This creates an engagement with milestones and selects the relevant company for the roster.
- Withdrawing a profile removes its approved projection and unaccepted applications. Accepted engagements remain in the simulation.

### Employee Journey and People Dashboard

Employee Journey shows the application history, pending offers and onboarding checklists. A seeded active employee lets evaluators try the checklist without completing the application funnel. People Dashboard lists fictional employees, project collaborators, pending offers and onboarding progress for a selected company. The accepted engagement can display the fictional person's name.

Application status and new offers have independent in-app notification settings. Messages are organized by fictional persona and can be marked as read. The notification inbox lives in the current tab.

- [Application and onboarding logic](https://github.com/KatiaUribe23/candidAIte/blob/gh-pages/demo.mjs)

## Community and social features

### Feed sources and filters

The feed combines job offers, company project briefs, fictional company news and member posts. Flyers and labels distinguish listing types. Users can search, filter by content type and sort by relevance to professional skills when profile information is available.

- Company opportunities link to their full posting and application flow. News entries show fictional company updates. Independent project calls accept expressions of interest under a demo alias.
- The composer creates an independent project call or community with a title, description and at least one skill. The creator becomes a member of a new community.
- Community pages allow people to join, leave and post messages while a member. The app derives a fictional alias from the selected demo participant.
- Each simulated participant can toggle a like. Comment threads combine seeded and session comments. Saving a post and expressing interest update the local feed state.

### State and modules

demo.mjs coordinates filters, composition, group pages, aliases, interest and saved items. social-extras.mjs supplies fictional news, seeded counts and Map and Set collections for likes, comments and open threads. These interactions are local to the tab. The alias demonstrates the interface for pseudonymous participation. A multiuser deployment would require separate privacy and moderation controls.

- [Interactive community feed](https://katiauribe23.github.io/candidAIte/#community)
- [Social interactions module](https://github.com/KatiaUribe23/candidAIte/blob/gh-pages/social-extras.mjs)

## Applied AI and chatbot

### Employer wording audit

- Rules. Four groups of expressions flag examples involving age, school prestige, origin or native-language proxies, and gender restrictions. Each finding includes a phrase, rationale and suggested rewrite.
- Local classifier. A two-class Naive Bayes model uses 24 training phrases, tokenizes English words, applies smoothing and scores up to 20 snippets. Flags identify wording worth reviewing. The prototype does not provide validation metrics for real hiring.
- Optional browser model. LanguageModel can review a fixed fictional posting and suggest job-related rewrites. The built-in model must be available. Local checks remain available when model setup or execution fails.

### Bilingual catalog chatbot

The chat accepts free-form input or a suggested question. The local classifier routes requests for jobs, projects, communities, application or publishing help, privacy, news and general guidance. Search gives greater weight to title, skill and company matches than secondary descriptions. Mutual fit breaks relevant ties when an approved fictional profile is available. Search returns up to three catalog links and can also point to independent project calls.

Gemini Nano can be enabled by the user on a compatible browser. The optional model selects an allowed operation and extracts keywords. Its response is constrained to JSON with tool and query fields. The application validates the result, constructs internal links and limits the query to 6.5 seconds. If the model fails, the agent returns to the local path. The interface queues replies.

The agent explains workflows and finds catalog entries. Applying, offering and accepting remain explicit UI actions. The private résumé draft is not attached as automatic chat context.

- [Published catalog agent](https://github.com/KatiaUribe23/candidAIte/blob/gh-pages/catalog-agent.mjs)

## Guided tours and demonstrations

### Interactive walk-through

guided-tour.mjs defines 15 stops with explanations, exercises and links. The tour covers opportunities, fit, projects, community, companies, the candidate profile, private CV review, notifications, posting and audit, hiring, onboarding, the roster, ethics and the chatbot. Controls move forward or backward, close the panel or open a section. The secondary action appears on stops that define one.

A sessionStorage flag records that the welcome prompt appeared. The current step lives in memory. Mascot animation respects reduced-motion preferences. The chatbot panel has its own interaction state.

### Guided players by role

- Candidate. Seven scenes cover search, the community, profile approval, mutual fit, an offer, onboarding and chat.
- Employer. Seven scenes cover posting creation, wording audit, anonymous comparison, application review, an offer, the team roster and chat.
- showcase.mjs controls the chapters, timeline and scene text. The iframe loads with showcase=1 and exposes a function that prepares reproducible fictional states. The player supports pause, replay, chapter navigation and visual captions. With reduced motion enabled, playback starts when the user presses Play.
The interactive testing route is suitable for independent exploration. The guided players are useful for presenting prepared states. A separate HTML player serves the silent MP4.

- [Candidate demo](https://katiauribe23.github.io/candidAIte/showcase.html?track=employee)
- [Employer demo](https://katiauribe23.github.io/candidAIte/showcase.html?track=employer)
- [Interactive testing](https://katiauribe23.github.io/candidAIte/index.html?mode=testing#jobs)

## Data services and deployment

### Data inventory

| Data | Representation and lifecycle |
| --- | --- |
| Companies, jobs, projects and people | Seed objects in demo-data.mjs are recreated on load. |
| New postings, approved projections and applications | Objects and arrays in the main module reset on reload. |
| Preferences, alerts and communities | JavaScript Map, Set and array collections are local to the tab. |
| Imported résumé | The browser reads the file and keeps the private draft text in memory. |
| Welcome and chatbot | The welcome flag uses sessionStorage. Conversation and the optional model session live in the current instance. |

### Hosting and local reproduction

The gh-pages branch serves static modules and assets. Resource URL parameters help with cache invalidation. From a local copy, run python -m http.server 8000 in the static root and open http://localhost:8000/. PDF and DOCX parsing need access to the appropriate CDNs. The optional browser model has separate device and browser requirements.

### Proposed backend for a multiuser pilot

A future implementation could use an API with accounts and company-scoped permissions, plus a database for approved profiles and application states. Original files and approved evidence would need separate data flows. Server-side transitions would require authorization, audit records and safe retries.

A real community would need moderation, reporting and membership checks. Persistent alerts, consent, data retention and profile withdrawal would need defined policies and services. These are proposed production capabilities.

- [Classroom guide](https://github.com/KatiaUribe23/candidAIte/blob/main/docs/CLASSROOM.md)

## Validation and technical questions

### Suggested classroom checks

| Test | Expected result |
| --- | --- |
| Search Python and switch Jobs and Projects | Results change. A project shows its duration and deliverable. |
| Import a fictional CV in Candidate Desk | Placeholders indicate excluded fields. The private file remains separate from the approvable profile. |
| Approve a persona, apply and send an offer | The review action advances the application once, and the offer appears in the candidate view. |
| Accept an offer and complete a milestone | Progress updates and the engagement appears for the correct company in People Dashboard. |
| Create a group, react and comment | Changes appear in the tab. Reloading restores seeded demo data. |
| Ask the chat in English and Spanish | It returns catalog links or contextual help. The local path works when the optional model is unavailable. |

### Checks already performed

Direct Node.js module tests passed for compatibility scores of 87% and 61% and for the unavailable case. The checks also covered the wording rules, learned classifier, skill extraction, résumé projection and local chat responses in English and Spanish. The table above is a protocol for testing the full journeys in a browser.

### Scope and common questions

The review references the published gh-pages modules and the documentation on main. GitHub Pages serves the app and browser code executes its simulated business workflows. The prototype uses local classifiers and an optional browser model. Compatibility is an explicit formula. Test with the supplied fictional CVs. A production pilot would require separate privacy and fairness evaluation.

- [Fictional CVs in ZIP format](https://katiauribe23.github.io/candidAIte/samples/cvs/CandidAIte-sample-CVs.zip)
- [Project journal](https://github.com/KatiaUribe23/candidAIte/blob/main/JOURNAL.md)
