# Career Context: why Kecek, and where it fits

## Who this is for

- Malaysian, **Kelantanese**, 2nd-year **AI** student at **Hanyang University ERICA** (Ansan, Korea). Graduating around Dec 2028. CGPA 3.85/4.5, MARA YTP scholar.
- **TOPIK 5**, fluent English, native Malay.
- Plan: work in Korea 1 to 2 years, then return to Malaysia.
- Target roles, in order: AI Software Engineer, ML Engineer, Backend SWE, CV Engineer, Robotics AI Engineer, Data Scientist, MLOps.
- Preferred industries: AI, computer vision, robotics, manufacturing AI, smart factory, autonomous systems.
- Already shipped: Erica Community Hub (~70 users, React/TS/Supabase/Vercel/Gemini, RLS + 56 tests), Project Dawn (NASA Space Apps, 4-player game in 48h), Batek Crunch ordering system (freelance), Seerah RAG assistant (FastAPI/ChromaDB). Coursework YOLO project (0.964 mAP50). Autonomous parking sim (Hybrid A*, Pure Pursuit).
- **Gap on the resume:** strong on product and AI-native building, **thin on training and evaluating your own models**.
- No winter internship calls this round. Available Dec 2026 to Mar 2027. Goal now: ship a project for the portfolio; aim for **summer 2027** internships.

## How we got to Kecek

1. Started with a **Korean dialect classifier** (wav2vec 2.0, AI Hub data). Rated **7/10 as written, 9/10 with rigor**.
2. Rejected Korea/Malaysia bridge ideas as too generic; wanted a **niche group with a real problem**.
3. **Kelantanese** became the niche: spoken Kelate is hard for outsiders, and no AI handles it.
4. Looked at the friend's **text** dialect site → pivoted to **speech + crowdsourcing**, which is still open.
5. Shaped into Kecek: collect game first, then play, then translate.

## Rating

**Overall: 8/10 as a portfolio piece.**

| | Score | Why |
|---|---|---|
| Originality | 9/10 | Spoken Kelate AI basically doesn't exist |
| Technical depth | 7/10 | Real fine-tuning, evaluation and a data pipeline, but builds on Whisper rather than inventing a model |
| Fun and shareability | 8/10 | State pride and AI fails travel well on Threads and TikTok |
| Career fit | 6/10 | Great for ML and AI engineer roles; weak for CV, robotics and smart factory |

**Difficulty: about 6.5/10.**
- Web app: easy for you (shipped similar stacks).
- ML: medium. Whisper + LoRA is well documented; evaluation takes care.
- **Hardest part: getting people to record.** Plan outreach as seriously as code.

**Fun or technical?** Both. Game on the front; data pipeline, quality checks, training and serving underneath. Recruiters get a demo they enjoy and depth to question you on.

## Why it's a strong portfolio piece

- Not a ChatGPT wrapper; fills the "train/evaluate my own model" gap.
- **Self-built dataset**: recruiters rarely see this. Strongest signal you can send.
- **True low-resource ML problem**: WER before vs after, by data milestone.
- You're one of very few people who can label this data correctly.
- **Real users** prove demand and product skill.
- Possible **paper or workshop submission** in year 3 (would raise it to a 9).

## Will it get you an internship?

- It gets you **interviews, not offers by itself**.
- **Projects** get your resume noticed and give you something strong to talk about.
- **Interviews** are passed with coding tests and ML basics → **keep up LeetCode** (target 250 to 300 quality problems before graduation).
- **Fastest path: an ERICA lab.** Undergraduate research internship (학부연구생) counts as real experience; show professors this project.
- **Korean edge:** TOPIK 5 + deployed AI work is rare. Apply to **startups and mid-size companies** too, not only Samsung, Naver, Kakao.
- Hiring hierarchy (from the original roadmap): internships > core skills (DSA/LeetCode) > projects. Projects are proof when you have no internship yet.

## Is it enough as a final portfolio piece?

**As one of your top 2 or 3: yes. As your only flagship: no.** It doesn't cover CV, robotics or smart factory.

Complete portfolio by graduation:
1. **Kecek**: speech and data.
2. **One industrial CV project**, e.g. defect inspection.
3. **Final year project** in robotics or smart factory.

Also from your career file: graduate with 6 to 8 polished projects; quality over quantity (2 or 3 excellent > 10 vibe-coded); ideal mix = 1 deep AI project, 1 full-stack/SaaS with friends, 1 open-source contribution. Kecek publishing a model (and maybe a dataset) on Hugging Face partly covers open source.

**Full plan:** Kecek now (deep ML project + story) → lab internship next year (experience) → final year project in smart factory/robotics (points straight at target jobs).

## Final year project ideas

| # | Idea | Covers |
|---|---|---|
| 1 | **Smart factory defect inspection with edge deployment**: real-time defect detection on a Jetson or Raspberry Pi, results logged to a dashboard | CV, MLOps, hardware. Korean manufacturers hire for exactly this |
| 2 | **Warehouse robot that picks by voice and vision**: small robot or simulation finds items by camera and takes spoken commands | Combines parking path planning, CV and the Kecek speech work. **Most "you"** |
| 3 | **Factory sound monitoring**: detect failing machines by sound, camera for confirmation | Audio skills in an industrial setting |
| 4 | **Few-shot defect detection**: train with only 5 to 20 defect images | Research-grade, publishable |
| 5 | **Autonomous parking v2**: move the simulation onto a small RC car with a camera and real path planning | Very demo-friendly |

**Pick: number 1 or 2.** Also mentioned: Malay/Korean/English code-switching speech as a research-heavy FYP.

## Team / SaaS with friends (from the original roadmap)

- Team SaaS is a separate, later goal. Kecek is the solo focus.
- **MacBook rule:** two friends have MacBooks (needed for iOS App Store). Don't cut off the other 4: they can do QA, user research, marketing and backend.
- App Store reality: 5 to 7 weeks including Apple's $99 fee and Google's mandatory 14-day closed testing.
- In a team project, be able to state your specific contribution ("I built the ML backend and API").

## Mindset

> "I don't want to become someone who can only prompt AI. I want to become an engineer who understands systems deeply enough to use AI as a force multiplier."

- Stop building 6 projects at once. Focus.
- You have enough ideas. **Pick one and record your first 50 clips this weekend.**
