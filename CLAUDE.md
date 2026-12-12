# CLAUDE.md

Instructions for Claude Code working in this repo. Read this every session.

## Project

**Kecek** (working name): a no-login, mobile-first web game that crowdsources spoken Kelantanese (Kecek Kelate) clips, verifies them by community vote, and trains a speech model that translates spoken Kelate into standard Malay. Kelantan only for v1, but "state/dialect" must stay a setting, never hard-coded.

Full plan: `docs/PRD.md`, `docs/TECH_STACK.md`, `docs/ROADMAP.md`, `docs/ML_PLAN.md`, `docs/UI_DESIGN.md`.

## Repo layout

```
kecek/
├── CLAUDE.md          # this file
├── README.md
├── DECISIONS.md       # engineering choices + why (owner writes; Claude may suggest)
├── docs/              # plan, prompts list, consent text, screenshots
├── web/               # Next.js + TypeScript + Tailwind (Vercel)
├── supabase/          # migrations, RLS policies, seed prompts
├── ml/                # OWNER WRITES THIS: export, clean, train, eval
│   ├── data/          # gitignored, never commit audio
│   ├── notebooks/
│   └── src/
└── api/               # FastAPI + Docker (Hugging Face Spaces)
```

## Stack

- `web/`: Next.js (App Router), TypeScript (strict), Tailwind. Audio via MediaRecorder. Deployed on Vercel.
- `supabase/`: Postgres + Storage + row-level security. All schema changes go through migrations in `supabase/migrations/`.
- `api/`: Python, FastAPI, Docker, faster-whisper / CTranslate2. Deployed on Hugging Face Spaces (free CPU).
- `ml/`: Python, PyTorch, transformers, datasets, peft, accelerate, W&B. Runs on the owner's PC (WSL2, RTX 3060 12GB).

## Hard rules

1. **Do not edit anything in `ml/src/` or `ml/notebooks/` without asking first.** The owner writes the data export, cleaning, training and evaluation code. In `ml/`, explain concepts and errors; don't write the solution unless asked explicitly.
2. **Never commit audio files or `.env` files.** Keep `ml/data/`, `*.wav`, `*.webm`, `*.ogg`, `*.mp3`, `.env*` in `.gitignore`.
3. **No login or authentication.** Users are identified by an anonymous device ID stored on the device.
4. **Consent before recording.** Never upload a clip without the consent flags stored alongside it. Public-dataset opt-in is a separate flag.
5. **Every table has RLS on.** Anonymous users can insert their own clips/votes and read only what they need. Admin actions go through a protected path.
6. **Mobile first.** Check every screen at phone width.
7. **Small steps.** One feature per change. Plan before code when asked.
8. Don't add dependencies or services beyond the stack above without asking.
9. Don't hard-code "Kelantan" in logic; read the dialect/state from config.

## Domain notes

- Clips: 3 to 8 seconds, 5 per round. Browser checks length and silence before upload.
- Verification: each clip gets 3 votes; verified at 2+ "yes", rejected otherwise.
- Profile fields (all optional): nickname, district (Kota Bharu, Pasir Mas, Tumpat, …), age range, gender.
- Anti-spam: daily clip limit per device; captcha only if abused; admin delete.
- Users can delete their own clips.
- UI copy uses Kelate where it's fun (e.g. "Kecek gapo?"), Malay prompts, warm batik reds and golds.

## Commands

<!-- Fill in once scaffolded. -->
- Web dev: `cd web && npm run dev`
- Web lint/typecheck: `cd web && npm run lint && npm run typecheck`
- Web tests: `cd web && npm test`
- Supabase local: `supabase start`; new migration: `supabase migration new <name>`
- API local: `cd api && docker build -t kecek-api . && docker run -p 7860:7860 kecek-api`

## How to work with the owner

- When asked to plan, **plan only**; don't write code until the plan is approved.
- Explain non-obvious choices briefly; the owner reviews every diff line by line.
- Suggest a `DECISIONS.md` entry when a real design choice is made.
- Before launch: run `/security-review` (voice data is personal data under Malaysia's PDPA).
