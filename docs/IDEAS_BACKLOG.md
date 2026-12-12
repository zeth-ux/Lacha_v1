# Ideas Backlog

Every idea from the brainstorm (11 Dec 2026) that isn't in Kecek's committed scope. Nothing here is decided. Kecek is the current focus.

---

## A. The original idea: Korean dialect classifier ("How Niche Are You")

**Concept:** users record Korean; a model predicts which regional dialect they lean toward (Seoul, Gyeongsang, Jeolla, Chungcheong…).

- **Stack (original):** fine-tune wav2vec 2.0 on RTX 3060 → FastAPI → Next.js + TS on Vercel; backend on Render or HF Spaces. $0.
- **Data:** AI Hub (NIA, Korean government) regional dialect speech set.
  - Sign up as **General Member** (not "Overseas Korean"); verify with Korean phone number in own name (ARC holder).
  - Each dataset needs its own download request (days). Some downloads Korea-only (fine from Ansan).
  - Audio is huge (hundreds of GB): download only needed regions so the 1TB drive survives.
  - Terms usually ban sharing raw audio: share code and model only.
  - If verification fails: ask department office or a professor. Meanwhile use a small public Korean speech set.
- **Rating:** 7/10 as written, 9/10 with rigor.
- **Risks:** many "fine-tuned wav2vec, got 90%" projects exist (evaluation must stand out); AI Hub speakers skew older and read regional scripts, so young Seoul-raised speakers may confuse the model (treat as a finding); check AI Hub terms before going public.
- **Tips:** speaker-based split (avoid leakage); test accent vs word choice using the same sentences across regions; start with 3 to 4 regions; a full wav2vec may not fit Render free memory.

**Three ways to build it:**
- **A. Rigorous classifier (4 to 6 weeks):** MFCC + logistic regression baseline → fine-tune wav2vec 2.0; per-region F1, confusion matrix, listen to errors; quantized ONNX on CPU in FastAPI + Docker; one-page frontend.
- **B. Explainable "accent map" (6 to 8 weeks):** A + probability bars per region, timeline of which parts sounded which region, accent-vs-word-choice test.
- **C. Machine sound fault detection:** detect broken pumps, fans, valves from sound (MIMII / DCASE datasets); anomaly score + spectrogram view; fits smart factory directly, avoids AI Hub licensing.
- Recommendation at the time: A then B, or C if aiming straight at smart factory.

**Viral ideas for it:** shareable result card ("62% Gyeongsang… 부산 할매 inside 🔥"); 사투리 레벨 score 0 to 100; challenge mode with fixed sentences ("밥 먹었어?", "뭐 하노?"); fake-accent mode; live stats page; foreigner angle ("What does my Korean accent sound like?", post your own TOPIK 5 result first); privacy line "audio deleted after prediction".

**7-week timeline (from 12 Dec):** W1 AI Hub + repo + processor test; W2 pipeline + speaker split + MFCC baseline; W3 to 4 fine-tune + F1 + confusion matrix + error analysis; W5 ONNX + FastAPI + Docker + HF Spaces; W6 Next.js + recording + result card + 5 to 10 friend testers; W7 fixes, README, demo video, Threads launch.

## B. Korea / Malaysia bridge ideas

- **Halal scanner for Korean products:** photo of ingredient label → OCR → flag pork, alcohol, gelatin, explain in English or Malay. Users: Muslim students, Malaysian and Indonesian tourists. CV project. Was the suggested "next project" after the dialect app.
- **Korean pronunciation coach for foreigners:** read a sentence, see which syllables were wrong. Reuses the audio pipeline. You're the test user.
- **Malay / Korean / English code-switching speech:** hard, research-heavy; better as a final year project.
- **Malaysia-focused later:** Manglish or Malay speech tools, Malay-language RAG.

## C. Kelantan and Malaysia niche ideas

- **Jawi OCR for old Kelantan texts:** pondok schools and old kitab; digitize scans into searchable text. Deep CV, almost no competition. (Top 3 pick.)
- **Batik and songket pattern ID:** name the motif and region; tell hand-made batik from printed fakes; helps small Kelantan sellers.
- **Wau and Dikir Barat archive:** detect and transcribe dikir barat performances; cultural heritage.
- **Pasar Siti Khadijah price tracker:** OCR handwritten price boards, log market prices over time.

## D. Malaysians in Korea

- **ARC and immigration letter explainer:** photo of a Korean government or landlord letter → plain Malay summary with deadline highlighted. Fastest to ship, guaranteed users. (Top 3 pick.)
- **Prayer-space / musalla finder:** community-tagged prayer spots on Korean campuses and subway stations, photos checked by AI.

## E. University and community

- **ERICA lab and professor matcher:** match interests to ERICA labs using their papers.
- **Student scholarship tracker:** scrape MARA, JPA and Korean scholarship notices; alert by eligibility. YADIM community would use it.

## F. Kecek feature ideas not yet scheduled

- **Voice duels:** "Can you say this in Kelate?"; locals score, outsiders guess; share clip/score card.
- **Fake-accent attempts:** outsiders try Kelate; failures become content.
- **Unlocks:** contribute 10 clips to unlock the translator.
- **Funny fails:** showcase model mistakes.
- **Dialect map:** pin hometown; map of word variation across Kota Bharu, Pasir Mas, Tumpat.
- **Lost words / "Save a word from Tok Wan":** older relatives record fading words; Raya angle.
- **Duet clips:** local + outsider side by side, TikTok-ready video export.
- **Translator voice mode / live subtitles:** point phone at Tok Wan, get standard Malay subtitles.
- **Live stats page:** anonymous totals for Threads follow-ups.
- **More states:** Terengganu and Kedah next, then Sabah, Sarawak (friend's 12 states as roadmap); state leaderboard.
- **Raya campaign:** "Teach your city friends your kampung dialect before balik kampung."

## G. Other projects from the career file

- AI Vision Inspection System (YOLO, OpenCV, Docker, FastAPI): industrial defects.
- Smart Parking Assistant: dashboard, visualization, analytics, path planning UI.
- AI Resume Analyzer.
- Multilingual AI Assistant (EN/KO/MS; OCR, translation, speech).
- AI CCTV (fire, smoke, falls, violence, suspicious behaviour).
- Final year project ideas: see [CAREER_CONTEXT.md](CAREER_CONTEXT.md).

## H. Side notes

- **Team SaaS with friends:** later goal; MacBook rule; App Store takes 5 to 7 weeks ($99 Apple fee, Google 14-day closed testing).
- **PC tip:** turn on XMP in BIOS (RAM at 2300).
