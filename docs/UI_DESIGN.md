# UI Design: Kecek

## Principles

- **Mobile first.** Almost everyone arrives from a Threads link on a phone.
- **One big button per screen.** Record is a big circle that shows a waveform while recording.
- **No login.** One tap from landing to playing.
- **Short rounds.** 5 clips per round, like the friend's site (8 words in about 2 minutes).
- **The result is the thing people post.** Every flow ends in something shareable.
- **Design before code.** Sketch the 5 screens first (Claude Design if available, or Figma). Get them right, then build.

## Look and feel

- Warm **Kelantan colours**: batik reds and golds.
- A few **songket patterns** as accents (don't overdo it).
- **Kelate wording in the UI**, e.g. "Kecek gapo?" for "Say it". Use `design:ux-copy` to tune button text.

## v1 screens (the core 5)

| # | Screen | Content | Main button |
|---|---|---|---|
| 1 | **Home** | "Help AI understand Kelate 🔊"; progress bar ("Kelantan has contributed 1,240 clips. Goal 5,000."); district leaderboard teaser | Start |
| 2 | **Consent** | What the voice is used for; checkbox for training; separate opt-in for public dataset; commercial-use wording (TBD); "18+ or with parent's permission"; optional nickname, district, age range, gender | Setuju (Agree) |
| 3 | **Record (Rakam)** | Malay prompt; big record circle with waveform; 3 to 8 s; type what you said in Kelate spelling; 5 clips per round | Record |
| 4 | **Verify (Dengar)** | Play someone's clip; "Betul Kelate? ✅❌"; "Clear audio?"; 5 clips per round | ✅ / ❌ |
| 5 | **Result card** | "I trained the AI" share card, sized for Threads and Instagram stories; contribution count; district rank | Share |

Plus: **Delete my clips** (settings) and an **Admin page** (clips today, verified, rejected, errors; delete; transcript fixes).

## Later screens

- **Kelate Meter (v2):** speak any sentence → score 0 to 100 and a title from "KL boy 😅" to "Tok Wan level 🔥" → share card.
- **Teka (v2):** outsiders hear a clip and guess the meaning.
- **Daily word (v2):** one dialect word a day with a streak.
- **Translate (v3):** speak Kelate → transcript + standard Malay; clinic phrasebook mode; "Was this right?".
- **Live stats page (later):** anonymous totals to post as Threads follow-ups.

## Viral and retention hooks

| Hook | What it does | Version |
|---|---|---|
| **Share card** | Ready-to-post image ("I trained the AI", Meter score). Matters most. | v1 |
| **District leaderboard** | Kota Bharu vs Pasir Mas vs Tumpat. Local pride does the marketing. | v1 |
| **Progress bar to a goal** | Collective goal (5,000 clips) | v1 |
| **Kelate Meter** | Easiest viral hook; people retry to beat friends | v2 |
| **Daily word + streak** | Wordle-style retention | v2 |
| **Teka guessing game** | Fun for outsiders; doubles as data | v2 |
| **State leaderboard** | "Kelantan contributed 2,400 clips this week, Terengganu 1,900" (once more states exist) | later |
| **Voice duels** | "Can you say this in Kelate?" Locals score others, outsiders guess; share clip/score | backlog |
| **Unlocks** | Contribute 10 clips to unlock the translator; see your voice "trained the AI" | backlog |
| **Funny fails** | Show when the model gets it badly wrong; people love sharing AI fails in their own dialect | backlog |
| **Duet clips** | Kelantanese voice + outsider's attempt side by side, TikTok-ready video | backlog |
| **Dialect map** | Pin hometown; live map of how words change from Kota Bharu to Pasir Mas to Tumpat | backlog |
| **Lost words / "Save a word from Tok Wan"** | Older relatives record words young people no longer use; emotional, shareable at Raya | backlog |
| **Translator voice mode** | Point phone at Tok Wan, get live subtitles in standard Malay; great for demo videos | backlog |

**The loop:** play → record → model improves → better translations → more people play.

## References

- **Mozilla Common Voice:** the gold standard for crowdsourced voice. Study its record and listen flows, then make yours more fun and more local.
- **Friend's site** ([terjemahlahh.com](https://www.terjemahlahh.com/ajar?v=3)): short-round, quiz-style feel.
- **Duolingo and Wordle:** streaks, progress, share cards.
- Korean "test your ___" culture (MBTI, personal colour tests): results built to be posted.

## Skills to use on design

- `design:design-critique` to review the screens.
- `design:ux-copy` for buttons and consent wording.
- `design:accessibility-review` is worth a pass before launch (contrast on batik colours, tap target size).
