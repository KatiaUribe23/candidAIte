# CandidAIte

Beyond bias. Towards talent.

**[Open the live CandidAIte demo](https://katiauribe23.github.io/candidAIte/)**

- **[Community feed](https://katiauribe23.github.io/candidAIte/#community)** · Browse fictional flyers for jobs and projects, create an anonymous community, or join a discussion.
- **[Employer demo](https://katiauribe23.github.io/candidAIte/#employer)** · Publish a detailed opportunity, audit wording, and review applications. [Open People Dashboard](https://katiauribe23.github.io/candidAIte/#people).
- **[Employee demo](https://katiauribe23.github.io/candidAIte/#journey)** · Open Employee Journey and choose **Try an active employee** to see onboarding. [Open Candidate Desk](https://katiauribe23.github.io/candidAIte/#candidate) to edit a fictional profile and its work preferences.

CandidAIte is a skills-first recruiting concept and classroom prototype. Browse an opportunity feed of fictional job offers and project briefs. Approve an anonymous fictional profile, apply, review the application from the employer side, and follow an accepted offer through onboarding.

- [Release plan and workflow](docs/classroom-plan.md)
- [Classroom guide and startup plan](docs/CLASSROOM.md)
- [CV screening policy, evidence, and fairness checks](docs/cv-screening-policy.md)
- [Project journal](JOURNAL.md)

To run the demo locally, serve this directory over HTTP with `python -m http.server 8000` and open `http://localhost:8000/`. Session changes reset on reload. Employer Desk includes a local learned wording classifier. On supported Chrome installations, Employer Desk can ask on-device AI to review a fixed fictional vacancy.
