# CandidAIte

Beyond bias. Towards talent.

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

CandidAIte is a skills-first recruiting concept and classroom prototype. Browse an opportunity feed of fictional job offers and project briefs. Approve an anonymous fictional profile, apply, review the application from the employer side, and follow an accepted offer through onboarding.

- [Release plan and workflow](docs/classroom-plan.md)
- [Classroom guide and startup plan](docs/CLASSROOM.md)
- [CV screening policy, evidence, and fairness checks](docs/cv-screening-policy.md)
- [Project journal](JOURNAL.md)

To run the demo locally, serve this directory over HTTP with `python -m http.server 8000` and open `http://localhost:8000/`. Session changes reset on reload. Employer Desk includes a local learned wording classifier. On supported Chrome installations, Employer Desk can ask on-device AI to review a fixed fictional vacancy.
