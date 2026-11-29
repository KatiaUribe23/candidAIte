# CandidAIte project journal

## November 23, 2026 — Getting started

**Objective.** Start the ethics project in Katia's existing GitHub repository and document its development in English.

**Work completed.** Katia shared the repository and product proposal. Codex reviewed the proposal, opened the repository, and verified that its main branch contained a README. At Katia's request, Codex added this journal and linked it from the README.

**Design discussion.** We discussed a possible demo using a fictional résumé and job posting. An applicant could preview the skills an employer would see, and an employer could review potentially biased wording. Showing how the job fits the applicant's preferences would also give the applicant a voice in the matching process.

**Current state.** The journal is the first project addition. The website and the proposed demo are still at the planning stage.

## November 23, 2026 — Brand identity and first interactive demo

Katia supplied the logo reference, slogan, palette, and typography. Codex sampled the four palette colors and built a responsive Spanish-language prototype with a text-based wordmark. The candidate can edit a fictional project and approve what the employer sees. The employer view displays the approved project and skills. Sharing lasts for the current page session.

A script-level check exercised both views and confirmed that approval displays the edited project. Visual browser testing is pending. The prototype uses a fixed sample and does not yet process uploaded CVs.

Katia reviewed the first version and wanted more depth. Codex added a technical illustration of the sample gripper, individual skill selection, and a way to withdraw a shared profile. A script-level check verified that approval copies the selected skills and edited text, and that withdrawal clears the employer view. The browser test could not launch Edge in this session.

## November 23, 2026 — Page-by-page planning

Katia shared the original project discussion. We reviewed the team's aim to reduce bias linked to school and gender, and the idea of matching jobs and applicants in both directions. The proposed next page is CV intake, leading into the existing candidate review. Later pages will cover vacancy review and explainable recommendations. This entry records planning only.

## November 23, 2026 — Multi-tab recruitment prototype

Katia requested a more developed site with separate workspaces. Codex built five main sections and linked candidate intake, consent, vacancy editing, a rule-based Spanish wording audit, and two illustrative fit indicators. PDF and DOCX selection is local; users enter their own project details manually. Sharing lasts for the open page session.

Script checks covered navigation targets, wording flags, skill and modality calculations, and withdrawal. Visual verification in the in-app browser was blocked for the local file URL.

## November 23, 2026 — Public classroom demo

At Katia's request, Codex published the multi-tab prototype through GitHub Pages using the gh-pages branch. An unauthenticated HTTP request returned status 200 and confirmed the candidate workspace and compatibility section in the published HTML. Demo URL: https://katiauribe23.github.io/candidAIte/

## November 25, 2026 — Mutual compatibility scoring and anonymous talent comparison

Marian updated the matching engine and employer talent view in `index.html` to align the prototype with Sections 6.5 and 7.2 of the Final Product Proposal.

The matching module now calculates a combined mutual compatibility score using the geometric mean ($\sqrt{\text{Employer fit} \times \text{Candidate fit}}$) alongside separate employer and candidate indicators, plus an explicit breakdown of matched and missing skills. In addition, the employer talent section was expanded from a single-profile preview into a structured anonymous comparison across three fictional profiles (`#0084`, `#0127`, and `#0042`), keeping names, photographs, and university prestige hidden.

A code-level review verified valid JavaScript syntax, consistent Spanish UI labels across the prototype, and proper score recalculation when preferred and offered work modalities differ.

## November 26, 2026 — Classroom demo with Marian’s contributions

Marian implemented the three-profile anonymous comparison and geometric-mean compatibility score. Codex published her work to GitHub Pages, added a fictional-CV entry point, corrected the comparison layout, and clarified what happens when a vacancy has no required skills. Script checks covered the three profiles, a 71% mutual fit for a modality mismatch with full skill coverage, missing requirements, and withdrawal. The public URL returned HTTP 200 with the new demo entry point.

## November 26, 2026 — Multi-bias audit demo preset button

Marian  added a one-click sample preset button (`Probar texto con múltiples sesgos`) to the employer job description form (`#job`) in `index.html`.

This enhancement allows presenters during live competition demonstrations to automatically populate the job role, work modality, and description fields with a sample text containing age, institutional prestige, native-speaker proxy, and gender bias indicators, triggering all four rule-based ethical audit alerts immediately without manual typing.

Verified that the button binds cleanly to the existing form controls (`#role`, `#mode`, and `#description`) and preserves valid JavaScript syntax and Spanish UI consistency across the application.

## November 26, 2026 — Multiple job recommendations in bidirectional matching

Marian expanded the bidirectional matching view (`#coincidencias`) in `index.html` to display additional simulated job recommendations tailored to the candidate's approved profile, aligning the prototype with Section 5.4 of the Final Product Proposal.

Alongside the primary editable employer vacancy, the matching section now evaluates two additional fictional roles (`Ingeniería Mecánica Junior` and `Diseño de Producto Industrial`) against the candidate's selected skills and preferred work modality, displaying each role's mutual compatibility score using the geometric mean ($\sqrt{\text{Employer fit} \times \text{Candidate fit}}$) and matched skill breakdown.

Verified clean grid rendering with existing `.cards` styles, valid JavaScript syntax, and consistent Spanish UI labeling across all views.

## November 28, 2026 — English classroom demo redesign

Katia specified a deeper, English-language prototype with a company directory, multiple fictional candidates and employers, connected application and review workflows, and documented CV screening decisions. The provided rubric confirmed the need to identify actual AI use and explain the ethical reasoning and startup model.

Codex built the redesign on a separate branch, retaining the prior prototype in repository history and crediting Marian's earlier matching and audit work above. The demo separates private CV review from fictional employer discovery. It adds an optional on-device AI vacancy review and keeps matching and the basic audit deterministic. The classroom guide documents the AI prompt, limitations, ethics rationale, and remaining team-supplied evidence.

**Verification.** Chrome checks passed for job filtering, the company directory, applicant approval, application submission, employer status changes, four wording flags, withdrawal, mobile layout, and local reads of synthetic TXT, PDF, and DOCX fixtures. Six engine assertions covered the two fit scores, identity-field invariance, a modality mismatch, missing job requirements, wording flags, and skill extraction. Live Gemini Nano inference requires a compatible device and was not verified in this session.

**Follow-up on AI availability.** The test browser reported Gemini Nano as unavailable. To make the AI feature usable on an ordinary browser, Codex added a supervised local wording classifier trained on 24 fictional examples. It flagged a held-out example, passed a neutral control, and appeared alongside the four fixed flags in Chrome. The browser workflow and private document checks passed again. The classifier gives advisory flags only and never reads CVs or controls matching.

## November 28, 2026 — Visual redesign for the public demo

Katia requested a more polished interface with an animated gradient, images, and distinct logos for the fictional companies. Codex redesigned the jobs landing and directory, introduced original geometric company marks, and added two generated editorial photographs packaged as WebP. The hero animation runs once and respects the reduced-motion preference.

Chrome checks verified image loading, the four marks, the reduced-motion behavior, mobile layout, and the existing candidate and employer workflow, including private test files and application withdrawal.

## November 28, 2026 — Presentation branding on the web

Katia shared the presentation as a visual reference. Codex sampled the four brand colors from the branding slide and applied the palette, Montserrat headings, the highlighted AI wordmark, and the slogan to the English demo. The animated hero draws on the cover gradient and thin rule. Homepage and directory images and fictional employer marks remain in the experience.

Chrome verified the locally served Montserrat font, branding, image loading, mobile layout, reduced motion, and the candidate-to-employer workflow.

## November 28, 2026 — Opportunity feed and connected workplace demos

Katia requested richer company publications covering job offers and specific projects, as well as separate employee and employer dashboards. Codex built a feed with six job offers and four project briefs, search and filters, a session-only saved list, and a preview panel. Employers can publish a fictional job or project. Project briefs include timelines, expected deliverables, and monthly-equivalent stipends.

The employee journey now connects application, human review, offer, acceptance, and onboarding milestones. After acceptance, the fictional persona appears in the selected company’s people dashboard as an employee or project collaborator. The prototype starts with one active fictional employee as an example. Private CV drafts remain outside the application and team roster.

Chrome checks covered search, filters, saving, project publishing, the complete project application and onboarding flow, roster switching, private TXT review, and mobile preview.

## November 28, 2026 — Detailed roles and demo entry points

Katia requested more descriptive opportunity pages, fuller demo fields, and direct links to the employer and employee demos. Codex expanded the ten sample postings with responsibilities, minimum requirements, preferred experience, benefits or project support, selection steps, schedules, and team details. Employers can fill those fields for new posts. The employee demo keeps work interests, availability, weekly hours, and engagement preferences private. The people dashboard displays the team and work setup from the posting.

Static checks confirmed the detail fields on all ten postings. Chrome exercised a detailed project publication, employee preferences and their exclusion from the employer view, the offer workflow, onboarding, and the mobile feed.

## November 28, 2026 — Fit indicators, application alerts, and community feed

Katia requested color-coded compatibility, separate job and project suggestions, clearer posting categories, application notification controls, and an anonymous social feed. Codex added labeled fit meters, job and project recommendations, and an in-app inbox with separate controls for status changes and offers. The community feed combines fictional company postings with anonymous participant calls and communities. It supports publishing, saving, registering interest, filtering, and sorting by approved skill overlap.

Chrome exercised low and perfect compatibility scores, separate recommendation sections, anonymous publication and interest, skill-overlap ranking, notification preferences and read state, and the existing project-to-onboarding workflow.

## November 28, 2026 — Social flyers and community spaces

Katia requested a more visual social feed and the ability to create communities. Codex added original responsive flyers for fictional jobs, projects, and community invitations. The feed now supports appreciation and gives project calls and communities separate entry points. A created community gets its own page with an alias-based roster count, join and leave controls, and a discussion. The data lives in the current tab.

Chrome verified flyer layout on desktop and mobile, anonymous community creation, joining and leaving, discussion posting, and the existing application and notification workflow.

## November 28, 2026 — Flyer discovery and visual variety

Katia reported difficulty finding the flyers and asked for more visual variety. Codex placed a featured flyer and a direct feed link on the landing page. Six layouts now vary typography, aspect ratio, visual hierarchy, and imagery. The site uses versioned asset URLs for the new release.

Chrome checked the featured flyer, six distinct styles, mobile feed sizing, and the community creation and discussion workflow.

## November 28, 2026 — Original hero artwork and landing search

Katia shared visual references and asked for a more elaborate image. Codex generated original glass-ribbon artwork in the CandidAIte palette, optimized it as WebP, and built a responsive hero around it. The landing search and suggested skills now filter the opportunity board. The featured flyer remains on the landing page in its own section.

Chrome verified that the artwork loads, the two search entry points filter the catalog, the flyer remains reachable, and the desktop and mobile application and community workflows continue to work.

## November 28, 2026 — Social feed, company news and catalog chat

Katia requested a richer social feed and a wider layout based on the presentation’s gradients. Codex added likes with counts, alias-based comments, company news, and a rule-based catalog guide. The desktop feed includes discovery links, a wider post stream, and a news rail. The site background and community header use short gradient animations that respect reduced motion.

## November 28, 2026 — Guided testing, demo players, and company branding

Katia asked for a complete onboarding tour, automated employee and employer demos, a guide mascot, page banners, and clearer company identities. Codex added a skippable welcome and 15-stop tour, two seven-scene players with chapters and captions, an original animated mascot shared with the chat, and presentation-inspired animated banners. Orbit Works, Canopy Grid, Harbor Studio, and Fieldnote Health have distinct wordmarks, geometric logos, and colors across the directory, profiles, and flyers. The README links to all three demo entry points.

Chrome verified the complete tour, playback and captions, the company identities, offer and roster scenes, chat, mobile layout, and reduced-motion behavior.

## November 28, 2026 — Guided tour button visibility

Katia spotted an empty action next to Open this section. Codex updated the tour styles to honor the hidden attribute and versioned the stylesheet. The sample community and chat actions remain available in their respective steps.

## November 28, 2026 — Bilingual catalog agent and chat access

Katia reported trouble with chat and asked to integrate an AI agent. Codex added a small bilingual text model that routes questions to catalog and help functions, optional on-device Gemini Nano with validated tool selection, and a higher layer for the open chat. Chrome verified English and Spanish questions and the fallback. The browser reported Gemini as unavailable, so tool routing was also tested with a simulated Gemini response.

## November 28, 2026 — Sample CVs and employer-view preview

Katia asked for downloadable Harvard-style fictional CVs and a visual explanation of anonymous screening. Codex produced five selectable-text PDFs and a ZIP, linked the files from the README and Candidate Desk, and added a browser-local employer preview. Blurred blocks represent omitted fields. Known sample identifiers and common contact formats are redacted from submitted evidence, and the approved projection is the one used in employer comparison.

Chrome verified all five PDF downloads and uploads, extracted skills, the placeholder display, the approved evidence in employer comparison, and the ZIP download.

## November 28, 2026 — Downloadable HD product showcase

Katia requested a higher-quality showcase with a download. Codex recaptured the live browser interactions with lower capture compression, re-exported the MP4 at 1080p and 30 fps, and verified that it runs for exactly two minutes. The timed English pitch and download links are included in the repository.

## November 29, 2026 — Shark Tank pitch video replacement

Katia supplied the final English script and asked to replace the published showcase. Codex retimed the browser footage to the seven script sections, added English narration and verbatim captions, adjusted the instrumental bed, and replaced the MP4 and timed script at their existing paths. FFmpeg decoded both streams through the 2:10 closing, and the published file was prepared from the verified export.

## November 29, 2026 — Silent Shark Tank showcase

Re-exported the 2:10 showcase without on-screen subtitles, narration or music. FFmpeg decoded the complete 1080p recording and confirmed that the MP4 contains one video stream.

## November 29, 2026 — Technical dossier and repository walkthrough

Added the English technical dossier and a separate walkthrough for teammates and evaluators. The walkthrough maps the source, documentation, assets, sample résumés, media, and branches. The main README highlights the walkthrough and links the dossier. Checked the walkthrough's relative file links against the tracked inventory and inspected the rendered English PDF.

## November 29, 2026 — Pitch video in the README

Added the team’s Google Drive pitch under its own heading for evaluators. Verified that the pitch link and the existing silent product showcase are both listed in the README on main.
