# Roadmap: Kecek (8 weeks)

Start: **Sat 12 Dec 2026**. Second launch: **early Feb 2027**.
Effort: **15 to 20 hours a week, about 120 to 160 hours total.**

## Time budget

| Period | Hours |
|---|---|
| Winter break, weekdays | 2 to 3 hours a day |
| Winter break, weekend days | 4 to 5 hours a day |
| Once semester starts (March) | 1 to 2 hours a day to maintain and keep training |

Imran's general weekly habits (from career file): university 10 to 15 h, projects 6 to 8 h, LeetCode 2 to 3 h, Korean 2 to 3 h, one AI paper/article a week. During the break, Kecek takes the bigger project slot. Keep LeetCode going.

## This week (starting 12 Dec)

- [ ] Create the `kecek` repo; write `CLAUDE.md`, `README.md`, `DECISIONS.md`.
- [ ] Sketch the 5 screens (Home, Consent, Record, Verify, Result card).
- [ ] Write 100 prompt sentences in Malay.
- [ ] Record 30 clips yourself on your phone.
- [ ] Set up WSL2 + CUDA and run plain Whisper on your own clips to get the **"before" WER**.

## Week by week

| Week | Dates | Goal | Checklist |
|---|---|---|---|
| 1 | 12 to 18 Dec | Foundations | Repo + docs; screen sketches; 100 prompts; 30 own clips; WSL2/CUDA; baseline Whisper WER |
| 2 | 19 to 25 Dec | Collect site built | Prompt list toward 300 to 500; record-and-verify site (Rakam, Dengar, consent, profile, delete); Supabase schema + RLS; reach 100 to 200 clips from self, family, friends |
| 3 | 26 Dec to 1 Jan | **Launch v1 Collect on Threads** | Leaderboard, progress bar, share card; anti-spam; admin page; `/security-review`; post on Threads; ask Kelantanese students in Korea and Kelantan communities |
| 4 | 2 to 8 Jan | First fine-tune | Weekly export; speaker-based split; first LoRA run; log WER in W&B |
| 5 | 9 to 15 Jan | Train + play | Retrain on new data; build **Kelate Meter** |
| 6 | 16 to 22 Jan | Train + play | Retrain; **Teka** guessing game; **daily word + streak**; WER milestone chart (1h, 3h, 5h) |
| 7 | 23 to 29 Jan | Translate + deploy | Translator (transcript + standard Malay); clinic phrasebook mode; "Was this right?" feedback; FastAPI + Docker on HF Spaces; rate limit/queue |
| 8 | 30 Jan to early Feb | **Second launch** | "The AI you helped train is live" Threads post; README with screenshots + architecture diagram; demo video; write-up "Fine-tuning Whisper on X hours of Kelantanese" |

Ship v1 in 3 weeks **even if it's ugly**.

## After launch (not scheduled)

- Live stats page, sharper features from the backlog.
- Write-up / blog post on LinkedIn and Threads.
- Raya campaign ("Teach your city friends your kampung dialect before balik kampung").
- Decide on dataset publishing.
- Consider other states (Terengganu, Kedah next).
- Possible paper or workshop submission in year 3.

## How to make sure it gets done

- **Weekly goal, daily small win.** Sunday night: pick this week's 3 tasks. Each day: one commit.
- **Monitoring:** no need to watch constantly. During launch weeks, check the admin page daily (clips today, verified, rejected, errors) and Vercel Analytics. A weekly status summary can be set up in this Claude project once it's live.
- **Public accountability:** post weekly progress on Threads ("Week 2: 340 clips"). Marketing and pressure at once.

## Main risks

| Risk | Mitigation |
|---|---|
| **Too little data** (biggest risk; low data = weak model) | Plan outreach as seriously as code; seed 100 clips yourself; ship collect early; leaderboard + share cards; ask communities |
| **Scope creep** | v1 = collect only; everything else is v2/v3 or backlog |
| Junk/spam clips | Device limits, silence checks, 3-vote verification, admin delete |
| Free tier sleeps/pauses or slows under load | Keep model small, rate limit/queue, keep Supabase active |
| Consent mistakes (PDPA) | Consent + opt-ins + delete from day one; can't fix retroactively |
| Accent vs word confusion in evaluation | Fixed prompt sentences make comparisons fair |
