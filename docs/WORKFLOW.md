# Workflow: building Kecek with Claude (the right kind of vibe coding)

## Core rule: AI codes the body, you engineer the brain

| Let Claude write | Write yourself |
|---|---|
| UI and screens | Data export and cleaning |
| Supabase schema and RLS | Training script |
| Record button, waveform | Evaluation (WER, splits) |
| Admin page | Error analysis |
| Docker and deploy config | `DECISIONS.md` |
| Boilerplate, CRUD | |

In `ml/`, use Claude only to **explain** concepts and errors, after you've read the stack trace yourself.

## Anti-vibe-coding rules (from the original roadmap)

1. **AI codes the body, you engineer the brain.** You must understand the core ML logic, data flow and architecture.
2. **No copy-paste debugging.** Read the stack trace manually first. Don't just paste the error back into Claude.
3. **Build backwards** for the ML side: model/training first → FastAPI → frontend. (For Kecek, the collect site ships first because data comes from users, but the ML core is still yours.)
4. **Keep a `DECISIONS.md`.** This is what interviewers actually read.

## Setup

- Use **Claude Code** in VS Code or the terminal **on your PC**, so it can also run GPU training.
- Write **`CLAUDE.md` first** (starter in this folder). Claude reads it every session.
- You can also ask this Claude project to start threads like "scaffold the web app" or "write the Supabase schema". They open pull requests you review and merge.

## The loop for every feature

1. **Plan:** "Plan the Verify screen. Don't code yet." Read the plan and push back.
2. **Build:** let Claude write it in one small step.
3. **Review:** read the diff line by line. If you can't explain it, ask why before accepting.
4. **Check:** run it on your phone.
5. **Commit:** one feature, one commit.

## Skills to use

| Skill | When |
|---|---|
| `/code-review` | Before each merge, to catch bugs |
| `/security-review` | Before launch (you're handling people's voices) |
| `design:ux-copy` | Button text, consent wording |
| `design:design-critique` | Reviewing your screens |
| `/simplify` | Once a feature works, to clean it up |
| Figma (connected) / Claude Design | Sketching the 5 screens before coding |

## References

- **Mozilla Common Voice** – record and listen flows.
- **Friend's site** (terjemahlahh.com) – short quiz rounds.
- **Hugging Face blog: "Fine-Tune Whisper For Multilingual ASR"** – training starting point.
- **Duolingo, Wordle** – streaks, progress, share cards.

## Weekly rhythm

- **Sunday night:** pick this week's 3 tasks.
- **Every day:** one commit (one small win).
- **Weekly:** export verified data, retrain, log WER in W&B, post progress on Threads.
- **Launch weeks:** check the admin page daily (clips today, verified, rejected, errors) and Vercel Analytics. You don't need to monitor constantly otherwise.

## Every project must have (from your portfolio standard)

- [ ] README
- [ ] Architecture diagram
- [ ] Documentation
- [ ] Installation guide
- [ ] Screenshots
- [ ] Demo (link + short video)
- [ ] Future improvements
- [ ] DECISIONS.md
