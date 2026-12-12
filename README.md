# Kecek planning docs

Plan for **Kecek** (working name): a no-login web game that crowdsources spoken Kelantanese and trains the first Kelate speech model. Written 11 Dec 2026 from the K-niche brainstorm.

| File | What's in it |
|---|---|
| [PRD.md](PRD.md) | Problem, users, goals, v1/v2/v3 features, crowdsourcing + verification, consent, metrics, open questions |
| [TECH_STACK.md](TECH_STACK.md) | Architecture, stack, accounts, costs, free-tier limits, PC specs |
| [ROADMAP.md](ROADMAP.md) | 8-week timeline from 12 Dec, this week's tasks, hours, risks |
| [ML_PLAN.md](ML_PLAN.md) | PC setup, data pipeline, speaker split, 3060 training settings, WER tracking, HF publishing pros/cons |
| [UI_DESIGN.md](UI_DESIGN.md) | 5 screens, mobile-first rules, Kelantan look, viral and retention hooks |
| [GROWTH_AND_BUSINESS.md](GROWTH_AND_BUSINESS.md) | Threads launches, friend's site + joint idea, what users prove, scaling, money paths |
| [CLAUDE.md](CLAUDE.md) | Starter CLAUDE.md for the repo root |
| [WORKFLOW.md](WORKFLOW.md) | Plan-build-review loop, what you write vs Claude, skills, weekly rhythm |
| [CAREER_CONTEXT.md](CAREER_CONTEXT.md) | Why this project, ratings, internship plan, final year project ideas |
| [IDEAS_BACKLOG.md](IDEAS_BACKLOG.md) | Every other idea discussed (Korean dialect classifier, halal scanner, Jawi OCR, …) |

When the repo exists: put `CLAUDE.md` at the root and the rest in `docs/`.

## Open decisions

- [ ] Final name
- [ ] Team up with the friend's site (terjemahlahh.com) or stay solo
- [ ] Publish the dataset on Hugging Face (model: yes)
- [ ] Consent wording for future commercial use
- [ ] Whisper small vs MMS
- [ ] Translation approach (word-list rules first, then LLM/fine-tune?)
