# CandidAIte classroom release plan

## Objective

Deliver a professional English-language prototype that instructors can test by November 29, 2026. Demonstrate the complete recruiting loop from candidate approval and job browsing to employer review.

## Decisions and assumptions

- Katia selected an explainable rules-based core and then shared the rubric requiring actual AI use. Keep the core deterministic and add an advisory local classifier trained on fictional wording plus optional on-device generative AI for a fictional vacancy.
- Build in the existing GitHub repository on the classroom demo branch. Keep the earlier work available in history and use GitHub Pages for the public demo after verification.
- Use fictional companies, jobs, and applicants. Support a private browser-only CV reader for evaluator documents. Assume test applications and employer actions model the flow within a single tab.
- Use the rubric's allowance for theoretical elements to document a funding and governance plan without implementing payments or live recruitment.

## Transition

| Area | Change | Verification |
| --- | --- | --- |
| Candidate desk | Retain approval and withdrawal. Add personas, recommendations, tracking, and private CV intake. | Approve, apply, update status, withdraw. Test CV reading and confirm private records stay out of employer view. |
| Employer desk | Retain the wording audit, anonymous comparison and separate fit scores. Add a catalog and application pipeline. | Search, post a fictional vacancy, trigger four flags and review an application. |
| Public experience | Replace the previous navigation with an English directory and connected workspaces. | Check navigation, mobile layout and the guide. |
| Documentation | Preserve credits and add the English classroom guide, research policy and journal entry. | Trace each documented feature to its implementation and record limits. |
| Publication | Verify before updating Pages. | Check the public URL. Recover by reverting the deployment commit if necessary. |

## Verification gates

Use paired fictional CVs with identical skills and different identity cues. Verify deterministic scores, consent and withdrawal, and test at least one synthetic file per advertised format. The model's availability is device-dependent. Test its fallback and record live-model verification separately.

## Open items

Katia's team owns the original brainstorming board, meeting evidence, and actual role assignments. The team should confirm whether the presentation device supports the on-device model.

## Out of scope

Production recruitment, accounts, real submissions, storage of personal data, payments, and claims of validated fairness.

## Demo workflow

```mermaid
flowchart LR
    A["Fictional profile"] --> B["Candidate approval"]
    B --> C["Explore jobs and apply"]
    C --> D["Employer review"]
    E["Private CV"] --> F["Local skill suggestions"]
    G["Fictional vacancy"] --> H["Rules, classifier and optional generative AI"]
    H --> D
```
