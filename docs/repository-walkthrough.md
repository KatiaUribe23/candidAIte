# CandidAIte Repository Walkthrough

Start here if you are evaluating, presenting, or maintaining CandidAIte. This guide maps every tracked file in the current `main` layout, explains the other branches, and gives you a reading order and a hands-on route through the application.

## Start with the product

1. Open the [interactive test site](https://katiauribe23.github.io/candidAIte/index.html?mode=testing#jobs) to try the full prototype with fictional data.
2. Pick the [candidate demo](https://katiauribe23.github.io/candidAIte/showcase.html?track=employee) or [employer demo](https://katiauribe23.github.io/candidAIte/showcase.html?track=employer) for a short guided presentation.
3. Open the [silent product showcase](https://katiauribe23.github.io/candidAIte/media/showcase.html) for the recorded walkthrough.
4. Read the [technical dossier](technical-dossier.md) for the data flow, scoring, AI components, implementation limits, and proposed production backend.

## Branches and deployment

| Branch | What it contains | When to use it |
| --- | --- | --- |
| [`main`](https://github.com/KatiaUribe23/candidAIte/tree/main) | The application source, sample résumés, media and full documentation. | Read the project or make source and documentation changes. |
| [`gh-pages`](https://github.com/KatiaUribe23/candidAIte/tree/gh-pages) | The files served by GitHub Pages, including static app assets, samples and media. This branch has a shorter README and its own journal. | Check the code and assets the public browser demo loads. |
| [`candidAIte-classroom-demo`](https://github.com/KatiaUribe23/candidAIte/tree/candidAIte-classroom-demo) | An earlier classroom implementation with its own README, journal, project instructions, core HTML/CSS/JavaScript and the original four classroom documents. | Trace the early prototype and local wording classifier in the project history. |

The public demo runs as a static site. There is no package installation or compilation step for the deployed app. GitHub Pages serves the files. The browser executes business logic and keeps simulated activity in the current instance, so reloads reset applications, approvals and social interactions.

## Project documentation

| File | What you will find |
| --- | --- |
| [`README.md`](../README.md) | Project overview, demo links, testing steps and fictional CV downloads. |
| [`AGENTS.md`](../AGENTS.md) | Project instructions that describe how to record completed work and verification in the journal. |
| [`JOURNAL.md`](../JOURNAL.md) | Dated development log, changes, collaborator credits and verification notes. |
| [`docs/repository-walkthrough.md`](repository-walkthrough.md) | This inventory and reading guide. |
| [`docs/technical-dossier.md`](technical-dossier.md) | Current frontend architecture, browser-side workflows, data handling, AI and deployment boundaries. |
| [`docs/CLASSROOM.md`](CLASSROOM.md) | Classroom instructions, ethics and AI disclosure, startup concept and submission materials. |
| [`docs/classroom-plan.md`](classroom-plan.md) | Original release objectives, design decisions, scope and validation criteria. |
| [`docs/classroom-flow.mmd`](classroom-flow.mmd) | Mermaid source for the original candidate, employer, CV and AI flow. Render it with a Mermaid-compatible viewer. |
| [`docs/cv-screening-policy.md`](cv-screening-policy.md) | Field-by-field screening rationale, research, limitations and proposed fairness checks. |

The walkthrough identifies where to look. The technical dossier explains how the current application behaves. The original classroom plan and journal give historical context for decisions and experiments.

## Application entry points and modules

| File | Responsibility |
| --- | --- |
| [`index.html`](../index.html) | Main entry point. Defines navigation, content region, status announcements, tour panels and chat shell. |
| [`demo.css`](../demo.css) | Main presentation layer for responsive views, banners, flyers, dashboards, focus states and animation. |
| [`demo.mjs`](../demo.mjs) | Main controller. Maps hash routes to views and handles discovery, candidate drafts, employer review, applications, onboarding and community actions. |
| [`demo-data.mjs`](../demo-data.mjs) | Fictional companies, jobs, projects and personas. Implements matching, skill extraction and wording checks. |
| [`cv-preview.mjs`](../cv-preview.mjs) | Fictional sample metadata and employer projection. Includes pattern-based redaction for the preview. |
| [`social-extras.mjs`](../social-extras.mjs) | Fictional company news, likes, comment threads and the chatbot interface. |
| [`catalog-agent.mjs`](../catalog-agent.mjs) | Bilingual request routing, catalog search and the optional browser model integration with local fallback. |
| [`guided-tour.mjs`](../guided-tour.mjs) | Fifteen interactive stops, welcome state and mascot behavior. |
| [`showcase.html`](../showcase.html) | Entry point for the candidate and employer automated demos. |
| [`showcase.css`](../showcase.css) | Layout and responsive styles for the automated demo player. |
| [`showcase.mjs`](../showcase.mjs) | Role tracks, scenes, playback controls, captions and coordination with the live app iframe. |

For a code reading session, open `index.html` first. Follow the import into `demo.mjs`, find `render()` for the route map, and then locate the delegated event handlers for the relevant screen. Open `demo-data.mjs` for sample data and matching rules, `cv-preview.mjs` for the employer projection, or `social-extras.mjs` followed by `catalog-agent.mjs` for the chatbot. The technical dossier maps each route to its interface.

## Visual assets and recorded media

| File | Use |
| --- | --- |
| [`candidAIte-hero.webp`](../candidAIte-hero.webp) | Main brand imagery and backgrounds. |
| [`candidAIte-mascot.webp`](../candidAIte-mascot.webp) | Mascot artwork used by the guide and demo experience. |
| [`research-studio.webp`](../research-studio.webp) | Editorial imagery for the prototype. |
| [`studio-team.webp`](../studio-team.webp) | Team and workplace imagery used in the presentation layer. |
| [`montserrat-latin.woff2`](../montserrat-latin.woff2) | Hosted Montserrat font file for Latin characters. |
| [`montserrat-OFL.txt`](../montserrat-OFL.txt) | License supplied with the Montserrat font. |
| [`media/showcase.html`](../media/showcase.html) | Browser player and download control for the recorded showcase. |
| [`media/CandidAIte-showcase-HD.mp4`](../media/CandidAIte-showcase-HD.mp4) | Silent 1080p recording of the product flow. |

There are two player pages. The root `showcase.html` runs an iframe-based demonstration. The player under `media/` opens the MP4.

## Fictional résumé fixtures

Download the [complete ZIP](../samples/cvs/CandidAIte-sample-CVs.zip) or choose an individual sample. These files are fictional and intended for the private CV review and classroom tests.

| Persona | File |
| --- | --- |
| C-042 · Sam Ellis | [`c-042-sam-ellis.pdf`](../samples/cvs/c-042-sam-ellis.pdf) |
| C-061 · Taylor Cruz | [`c-061-taylor-cruz.pdf`](../samples/cvs/c-061-taylor-cruz.pdf) |
| C-084 · Andrea Luna | [`c-084-andrea-luna.pdf`](../samples/cvs/c-084-andrea-luna.pdf) |
| C-109 · Riley Santos | [`c-109-riley-santos.pdf`](../samples/cvs/c-109-riley-santos.pdf) |
| C-127 · Alex Rivera | [`c-127-alex-rivera.pdf`](../samples/cvs/c-127-alex-rivera.pdf) |

## Run a walkthrough

1. **Explore.** In [Opportunities](https://katiauribe23.github.io/candidAIte/#jobs), search for Python, switch between Jobs and Projects, save an item and open its detail page. Compare the responsibilities and benefits of a role with the duration and deliverable of a project.
2. **Review a résumé.** In [Candidate Desk](https://katiauribe23.github.io/candidAIte/#candidate), import a sample PDF and inspect the employer preview. For an application, choose a fictional persona and approve its demo profile. The imported CV remains in private review.
3. **Follow an application.** Open a posting, check the employer, candidate and mutual fit scores, then submit a demo application. In [Employer Desk](https://katiauribe23.github.io/candidAIte/#employer), select that posting, mark the request under review and send a demo offer. Try the wording audit on the fictional example.
4. **Accept and onboard.** In [Employee Journey](https://katiauribe23.github.io/candidAIte/#journey), check the notification, accept the offer and mark a milestone. Open [People Dashboard](https://katiauribe23.github.io/candidAIte/#people) and select the same company to see the resulting roster entry.
5. **Explore collaboration and help.** In [Community Feed](https://katiauribe23.github.io/candidAIte/#community), open a fictional news post, like or comment on a post, and create a group or project call. Open the group and try the chat in English or Spanish.
6. **Reproduce locally.** From an existing checkout, serve the repository root with `python -m http.server 8000` and open `http://localhost:8000/`. PDF.js and Mammoth require their CDN assets for PDF and DOCX import. Use pasted text if the downloads are unavailable.

For a technical review, use the [dossier validation checklist](technical-dossier.md#validation-and-technical-questions) and compare outcomes with the [journal](../JOURNAL.md). Use fictional data throughout.
