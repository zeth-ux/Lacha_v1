# PRD: Kecek (working name)

> Spoken Kelantanese (Kecek Kelate) to standard Malay. A fun, no-login web game that crowdsources Kelate voice clips, then uses them to train a speech model.

Status: planning. Written 11 Dec 2026. Owner: Imran.

---

## 1. One-line pitch

"Help AI understand Kelate 🔊". People play short voice games, their recordings train the first speech model for Kelantanese, and the model then translates spoken Kelate into standard Malay.

## 2. Problem

- Kecek Kelate is famously hard for other Malaysians to understand.
- Almost no AI handles it. Off-the-shelf speech models fall apart on spoken Kelate.
- **Real pain:** doctors, nurses, teachers and civil servants posted to Kelantan from other states struggle to understand elderly patients and locals. In a clinic, a misunderstanding is a real risk.
- **No spoken dataset exists.** You can't train a model without one, so the project builds one.
- A friend's site, [terjemahlahh.com](https://www.terjemahlahh.com/ajar?v=3), already crowdsources **text** dialect words for 12 states. Nobody handles **spoken** Kelate. Speech is the open gap.

## 3. Target users

| User | What they want | What they do in Kecek |
|---|---|---|
| **Kelantanese contributors** (locals, family, Kelantanese students in Korea, Kelantan TikTok/Threads communities) | State pride, fun, "I trained the AI" | Record clips, verify others' clips, climb the district leaderboard |
| **Outsiders posted to Kelantan** (doctors, nurses, teachers, civil servants) | Understand locals and elderly patients | Use the translator (v3), clinic phrasebook mode |
| **Curious Malaysians / Threads crowd** | A fun "test your ___" moment to share | Kelate Meter, Teka (guess) game, share cards |
| **Older relatives (Tok Wan generation)** | Preserve words young people no longer use | "Save a word from Tok Wan" recordings (idea, see backlog) |

## 4. Goals

1. Build the **first open spoken Kelantanese dataset** (crowdsourced, verified, consented).
2. Fine-tune a speech model (Whisper small or MMS + LoRA) and **show the word error rate (WER) dropping** as data grows.
3. Ship a **public web link, no login**, that people actually play and share on Threads.
4. Make a portfolio piece that proves Imran can **collect data, train, evaluate and serve** his own model, not just call APIs.

### Non-goals (for now)

- No App Store or Play Store app (costs money, adds weeks, a web link is less friction).
- No user accounts or authentication.
- No other states in v1. Kelantan only, but the code treats "state/dialect" as a setting so others can be added later.
- No competing with the friend's text translator.

## 5. Scope decisions already made

- **Kelantan only for v1.** One dialect done well beats 12 done badly.
- **No login.** Anonymous device ID stored on the device. Less friction.
- **Ship the collect game first, with no AI.** Users and data arrive before the model exists (same trick as the friend's site). Gives something to post in about 3 weeks instead of 8.
- **Web, not native app.**
- **Start narrow on translation:** a clinic phrasebook mode (pain, symptoms, medication) is the niche inside the niche.

## 6. Features

### v1: Collect (launch around week 3)

- [ ] **Landing page:** "Help AI understand Kelate 🔊", one tap to start. No login.
- [ ] **Consent screen** (see section 8) before any recording.
- [ ] **Rakam (record):** show a Malay word or sentence, user says it in Kelate. 3 to 8 seconds per clip, 5 clips per round.
- [ ] **Transcript:** user types what they said in Kelate spelling (or admin corrects later). Whisper needs audio paired with text.
- [ ] **Dengar (verify):** hear someone else's clip and vote "Betul Kelate? ✅❌" plus "Clear audio?".
- [ ] **Profile without login:** optional nickname, district (Kota Bharu, Pasir Mas, Tumpat, etc.), age range, gender. Stored on device with an anonymous ID.
- [ ] **Progress bar:** "Kelantan has contributed 1,240 clips. Goal 5,000."
- [ ] **District leaderboard.**
- [ ] **Shareable "I trained the AI" card** sized for Threads and Instagram stories.
- [ ] **Delete my clips** option.
- [ ] **Admin page:** clips today, verified, rejected, errors; delete button; transcript correction.

### v2: Play (weeks 4 to 6)

- [ ] **Kelate Meter:** speak any sentence, get a score from "KL boy 😅" to "Tok Wan level 🔥". Easiest viral hook. People retry to beat friends.
- [ ] **Teka (guess):** outsiders hear a clip and guess the meaning.
- [ ] **Daily word with a streak** (Wordle-style retention).

### v3: Translate (weeks 7 to 8)

- [ ] Speak Kelate, get a **transcript + standard Malay translation** (English is a possible extra).
- [ ] **Clinic phrasebook mode** (pain, symptoms, medication).
- [ ] **"Was this right?" feedback**, which feeds data back in.

### Later / nice to have (not committed)

See [UI_DESIGN.md](UI_DESIGN.md) and [IDEAS_BACKLOG.md](IDEAS_BACKLOG.md): voice duels, fake-accent attempts, duet clips, dialect map, lost words, funny fails, unlocks, live subtitles mode, live stats page.

## 7. Crowdsourcing and verification flow

1. **Prompts:** start with 300 to 500 Malay sentences: daily life, food, family, clinic phrases. Possibly ask the friend for their word list.
2. **Record:** user records in the browser. Browser checks length and silence before upload.
3. **Upload:** clip goes to Supabase Storage with metadata (prompt, district, age range, gender, device ID, consent flags).
4. **Verify:** each clip gets votes from 3 other people. **Verified at 2 or more "yes" votes, rejected otherwise.** (Adapted from the friend's "3 locals agree" rule, but for listening.)
5. **Transcript:** contributor's typed Kelate spelling, corrected in admin where needed.
6. **Export:** weekly, pull verified clips + transcripts as a training set (see [ML_PLAN.md](ML_PLAN.md)).
7. **Seeding:** Imran records the first 100 himself, then family, Kelantanese students in Korea, Kelantan TikTok and Threads communities. Kelantanese TikTok and YouTube audio was also mentioned as a source, **only with the creator's permission**.
8. **Anti-spam:** daily clip limit per device, automatic silence/length checks, captcha only if abused, admin delete button.

## 8. Consent, privacy and safety (must-haves before launch)

Voice is personal data under Malaysia's **PDPA**. Get this right from day one, because it can't be changed for clips already collected.

- [ ] **Consent checkbox** explaining what the voice is used for (training and sharing the model).
- [ ] **Separate opt-in checkbox for public dataset release** (needed if the dataset is ever published on Hugging Face).
- [ ] **Consent wording decision on commercial use** (open question, see below). Advice given: word consent to allow future commercial use, with a clear opt-out, so the business door stays open.
- [ ] **Age note:** "18+ or with parent's permission".
- [ ] **Delete option:** users can delete their clips later (tie to anonymous device ID).
- [ ] Privacy line on the landing page. (For the Kelate Meter / translator: audio used only for prediction can be deleted after prediction; state this clearly.)
- [ ] Never commit audio or `.env` files to git.
- [ ] Run `/security-review` before launch.

## 9. Success metrics

Track from day one (needed for the resume, the interview story and any future business talk):

- **Contributors:** unique devices that recorded at least one clip.
- **Clips:** recorded, verified, rejected. Target: 5,000 clips (progress bar goal).
- **Hours of verified audio:** milestones at 1, 3 and 5 hours (and 10 if possible).
- **Model WER:** "before" (plain Whisper on Kelate) vs after each data milestone. The "more data, better model" chart is the key interview visual.
- **Retention:** daily word streaks, return visits.
- **Shares:** share card downloads/clicks, Threads post engagement.
- Example resume line target: "800 people recorded 6,000 clips".

## 10. Open questions

- [ ] **Final name.** "Kecek" is a working name only.
- [ ] **Team up with the friend's site (terjemahlahh.com) or stay solo?** Joint idea: their dictionary becomes the text layer, Kecek's speech model becomes their voice feature.
- [ ] **Publish the dataset on Hugging Face?** Model weights: yes. Dataset: decide later, only opted-in verified clips. Consent must be collected from day one either way.
- [ ] **Commercial use in consent wording?** Decide before collecting.
- [ ] **Whisper small vs MMS** as the base model.
- [ ] **Translation approach:** start with rules from a word list, then maybe a small LLM or fine-tuned model.
- [ ] **Prompt source:** write own 300 to 500 sentences, and/or use the friend's word list.
- [ ] Domain name (optional, about RM50 a year).
