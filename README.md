# CandidAIte

Beyond bias. Towards talent.

> [!IMPORTANT]
> **Start here.** The [Repository Walkthrough](docs/repository-walkthrough.md) maps every tracked file, explains the branches, and walks you through the complete prototype.

## Pitch - CandidAIte

[Watch Pitch - CandidAIte on Google Drive](https://drive.google.com/file/d/1k8AEJBQLSCMBY9jT1Ltep_M2b33zvbm9/view?usp=sharing)

## Product showcase

[Watch or download the showcase](https://katiauribe23.github.io/candidAIte/media/showcase.html?v=shark-tank-silent) · [Download the MP4](https://katiauribe23.github.io/candidAIte/media/CandidAIte-showcase-HD.mp4?v=shark-tank-silent)

The 2:10 product showcase is a silent 1080p MP4 of approximately 14.4 MB.

## Three ways to try CandidAIte

| Version | What it shows | How to use it |
| --- | --- | --- |
| [Employee demo](https://katiauribe23.github.io/candidAIte/showcase.html?track=employee) | Search, community, anonymous profile approval, compatibility, an offer, and onboarding. | The player advances through seven scenes. Pause, replay, choose a chapter, or open the chat with **Ask the guide**. |
| [Employer demo](https://katiauribe23.github.io/candidAIte/showcase.html?track=employer) | Posting, language audit, anonymous comparison, application review, offers, and the team roster. | Watch the seven scenes or jump to a chapter. The mascot narrates in on-screen captions. |
| [Interactive testing](https://katiauribe23.github.io/candidAIte/index.html?mode=testing#jobs) | The full class prototype with fictional companies and candidates. | Choose **Start guided tour** or reopen **Guided tour** in navigation. The 15 stops link to the features and suggest an action for each. |

The automated players use snapshots of the live interface. If reduced motion is enabled, select **Play** to start. In interactive testing, changes stay in the current tab.

### Suggested hands-on test

1. Choose a fictional persona and approve its anonymous profile.
2. Open a job or project, review the fit bars, and submit a demo application.
3. In Employer Desk, find the application, mark it under review, and send an offer.
4. In Employee Journey, accept the offer and check a milestone. Confirm that the demo employee appears in the People Dashboard.
5. Open Community Feed, create a community using fictional information, and try comments or the chat guide.

**[Open the live CandidAIte demo](https://katiauribe23.github.io/candidAIte/)**

- **[Community feed](https://katiauribe23.github.io/candidAIte/#community)** · Browse fictional flyers for jobs and projects, create an anonymous community, or join a discussion.
- **[Open Employer Desk](https://katiauribe23.github.io/candidAIte/#employer)** · Publish a detailed opportunity, audit wording, and review applications. [Open People Dashboard](https://katiauribe23.github.io/candidAIte/#people).
- **[Open Employee Journey](https://katiauribe23.github.io/candidAIte/#journey)** · Open Employee Journey and choose **Try an active employee** to see onboarding. [Open Candidate Desk](https://katiauribe23.github.io/candidAIte/#candidate) to edit a fictional profile and its work preferences.

## Download fictional CVs for testing

[Download all five PDFs as a ZIP](https://katiauribe23.github.io/candidAIte/samples/cvs/CandidAIte-sample-CVs.zip). Each CV is a one-page, Harvard-style sample with selectable text. Names, institutions, and contact details are fictional.

| Profile | Name | Example project | File |
| --- | --- | --- | --- |
| C-084 | Andrea Luna | Robotic Gripper Prototype | [Download PDF](https://katiauribe23.github.io/candidAIte/samples/cvs/c-084-andrea-luna.pdf) |
| C-127 | Alex Rivera | Campus Energy Dashboard | [Download PDF](https://katiauribe23.github.io/candidAIte/samples/cvs/c-127-alex-rivera.pdf) |
| C-042 | Sam Ellis | Accessible Scheduling Prototype | [Download PDF](https://katiauribe23.github.io/candidAIte/samples/cvs/c-042-sam-ellis.pdf) |
| C-061 | Taylor Cruz | Open-source Greenhouse Controller | [Download PDF](https://katiauribe23.github.io/candidAIte/samples/cvs/c-061-taylor-cruz.pdf) |
| C-109 | Riley Santos | Accessible Volunteer Signup | [Download PDF](https://katiauribe23.github.io/candidAIte/samples/cvs/c-109-riley-santos.pdf) |

1. Open [Candidate Desk](https://katiauribe23.github.io/candidAIte/index.html?v=cv-preview&mode=testing#candidate) and upload a PDF under **Open a local file**.
2. Check **Employer view preview**. The skills appear below four blurred placeholders for excluded fields. Edit the evidence field to see the preview update.
3. To test employer comparison, choose the matching fictional persona and click **Approve demo profile**. The uploaded file stays in private review. Open [Employer Desk](https://katiauribe23.github.io/candidAIte/#employer) to compare the approved fictional profile.

CandidAIte is a skills-first recruiting concept and classroom prototype. Browse an opportunity feed of fictional job offers and project briefs. Approve an anonymous fictional profile, apply, review the application from the employer side, and follow an accepted offer through onboarding.

- [Release plan and workflow](docs/classroom-plan.md)
- [Classroom guide and startup plan](docs/CLASSROOM.md)
- [Technical dossier](docs/technical-dossier.md) · Frontend, browser-side application logic, AI, data flows, and deployment.
- [CV screening policy, evidence, and fairness checks](docs/cv-screening-policy.md)
- [Project journal](JOURNAL.md)

To run the demo locally, serve this directory over HTTP with `python -m http.server 8000` and open `http://localhost:8000/`. Session changes reset on reload. Employer Desk includes a local learned wording classifier. On supported Chrome installations, Employer Desk can ask on-device AI to review a fixed fictional vacancy.
