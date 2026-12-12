# Growth and Business: Kecek

## 1. Launch plan (Threads first)

Sharing on Threads is the **marketing**, not a replacement for deploying. The app has a real public link.

| When | Launch | Message |
|---|---|---|
| Week 3 (around 1 Jan) | **Launch 1: Collect** | "Help AI understand Kelate 🔊". Record and verify clips; share "I trained the AI" card |
| Weekly | Progress posts | "Week 2: 340 clips". Marketing + accountability |
| Weekly | Leaderboard posts | District rivalry; live stats as follow-up posts |
| Week 8 (early Feb) | **Launch 2: Model live** | "The AI you helped train is live". Kelate Meter, translator, demo video |
| Raya season | **Raya campaign** | "Teach your city friends your kampung dialect before balik kampung"; "Save a word from Tok Wan". Timing matters |

### Seeding contributors

1. Record the first 100 clips yourself.
2. Family and friends.
3. Kelantanese students in Korea (and YADIM Korea network).
4. Kelantan TikTok and Threads communities.

### Before a big post

- [ ] Rate limit / queue on the backend.
- [ ] Supabase not paused; HF Space awake.
- [ ] Share card renders correctly on Threads and Instagram stories.

## 2. The friend's site (terjemahlahh.com)

**What it is:** crowdsources dialect **words** (text) for 12 states, Kelantan included. 8 words in about 2 minutes. An answer counts once **3 locals agree**. Encourages others to use the site to collect data and train. Hooks: contributor credit and a share button. The banner reads "kalau terjemah kurang accurate sila main quiz ni supaya translation lebih mantap".

**What it means for Kecek:**
- The Kelate **text** translator is partly taken. Don't compete with a friend on the same thing.
- **Speech is still open.** Nobody handles spoken Kelate.
- Their 12 states are a **roadmap** for which dialects to add after Kelantan.

**Joint idea (open decision):**
- Their dictionary → Kecek's **text layer** (translation word list).
- Kecek's speech model → their **voice feature**.
- Resume line: "I built the speech model for a dialect platform with real users."

**Decision status: OPEN.** Team up or stay solo? Not decided.

## 3. What getting users proves

1. **People want it.** "800 people recorded 6,000 clips" beats "I built an app".
2. **The model gets better.** More verified clips → lower WER. That chart is the best interview slide.
3. **You can run a product.** Growth, data quality, handling feedback: what startups and product-minded teams look for.
4. The **crowdsourcing app itself** is a strong portfolio piece: a real data pipeline with quality control, which most student projects never have.

## 4. Is it scalable?

- **Technically yes.** Each new dialect is new prompts + new data: Terengganu and Kedah next, then Sabah, Sarawak.
- **The hard part is volunteers per state**, not code.
- Build for it now: state/dialect is a setting in the code from day one.

## 5. Can it make money?

**Honest answer: not as a consumer app.** Kelantan is a small market, and people won't pay to translate their own dialect. Money, if any, comes from businesses.

| Path | Buyer | Notes |
|---|---|---|
| **Dialect speech API** | Call centres, banks, telcos, government hotlines that struggle with strong-dialect callers | Most realistic buyer |
| **Healthcare transcription** | Clinics and hospitals in Kelantan and Terengganu | Ties to the original clinic problem |
| **Data licensing** | Speech companies needing Malaysian dialect data | **Only if consent allows commercial use. Decide before collecting; can't change later** |
| **Grants** | MDEC, cultural-heritage funds, university innovation grants | More realistic than revenue at first |

### Keep the business door open

- [ ] Word consent to allow **future commercial use, with a clear opt-out** (open decision; needs to be settled before launch).
- [ ] Track users, clips and model accuracy **from day one**.
- [ ] Support **more than one dialect** in the code.

**Trigger to revisit:** if it grows past a few thousand users, talk to a call centre or apply for a grant. Until then, build it as a portfolio and community project. Money is a bonus, not the plan.

## 6. Impact story (for interviews and posts)

- Helps **preserve a dialect**.
- Helps **outsiders posted to Kelantan** (doctors, nurses, teachers, civil servants).
- Creates the **first dataset of its kind**.
- Small in size, but genuine.
