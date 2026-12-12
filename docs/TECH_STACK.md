# Tech Stack: Kecek

Total cost: **RM0 to RM50** (only the optional domain costs money; Claude Pro subscription not counted).

## Architecture at a glance

```
Phone browser (from a Threads link)
   │  MediaRecorder audio, no login, anonymous device ID
   ▼
web/  Next.js + TypeScript + Tailwind  ──── hosted on Vercel (Hobby)
   │                        │
   │ clips + votes          │ v2/v3: audio for Meter / translation
   ▼                        ▼
supabase/                  api/  FastAPI in Docker ── Hugging Face Spaces (free CPU)
Postgres + Storage + RLS        faster-whisper / CTranslate2, model pulled from HF Hub
   │
   │ weekly export of verified clips + transcripts
   ▼
ml/  Python + PyTorch + transformers + peft  ── trained on Imran's PC (RTX 3060 12GB)
   │  logs to Weights & Biases
   ▼
Model pushed to Hugging Face Hub → Space reloads it
```

## Components

| Layer | Choice | Why | Notes |
|---|---|---|---|
| Frontend | **Next.js + TypeScript + Tailwind** | Proper frontend/backend split, good UI control, already used React/TS on Community Hub | Chosen over Streamlit for UI/UX flexibility |
| Audio capture | **Browser MediaRecorder API** | Works on phones, no app, no login | 3 to 8 s clips, length + silence check in browser |
| Frontend hosting | **Vercel (Hobby, free)** | Already used; preview deploys per PR | Add **Vercel Analytics** |
| Database + storage | **Supabase** (Postgres, Storage, row-level security) | Already used on Community Hub; RLS for access rules | Short compressed clips are tiny, free tier holds thousands |
| ML framework | **Python, PyTorch, Hugging Face transformers, datasets, peft, accelerate** | Standard for fine-tuning speech models | |
| Base model | **Whisper small** or **MMS**, fine-tuned with **LoRA** | LoRA saves memory to fit 12GB VRAM | Open choice: Whisper small vs MMS |
| Model serving | **FastAPI in Docker on Hugging Face Spaces (free CPU)** | Free, simple; full models may not fit Render's free memory | Use **faster-whisper / CTranslate2** for CPU speed. Earlier idea: quantized ONNX |
| Translation (v3) | Rules from a word list first, then maybe a small LLM or fine-tuned model | Start simple | Friend's dictionary could become the text layer if teaming up |
| Experiment tracking | **Weights & Biases** (free for students) | Log every training run, WER charts | |
| Code hosting | **GitHub** monorepo | See [CLAUDE.md](CLAUDE.md) for layout | Never commit audio or `.env` |
| Dev environment | **Windows + WSL2 Ubuntu** (or dual-boot Ubuntu) with CUDA | WSL2 easier, supports CUDA | See [ML_PLAN.md](ML_PLAN.md) |
| AI coding | **Claude Code** in VS Code or terminal on the PC | Can also run GPU training locally | See [WORKFLOW.md](WORKFLOW.md) |
| Design | Claude Design if available, or **Figma** (connected) | Sketch 5 screens before coding | See [UI_DESIGN.md](UI_DESIGN.md) |

## Accounts to create

- [ ] GitHub (exists: `zeth-ux`)
- [ ] Vercel (Hobby)
- [ ] Supabase (free tier)
- [ ] Hugging Face (Hub + Spaces)
- [ ] Weights & Biases (student/free)
- [ ] Optional: domain, about RM50 a year

## Free-tier limits to watch

| Service | Limit / gotcha | What to do |
|---|---|---|
| Supabase free | 1GB storage, 500MB database | Compress clips (short Opus/WebM); monitor usage |
| Supabase free | **Projects pause after about a week of no activity** | Keep activity during build; check before launch |
| Hugging Face free Spaces | **Sleep when idle**, first request is slow | Warn users ("waking up the AI…"); keep model small |
| Free backend in general | Slows down if a Threads post takes off | Keep model small; add a simple **queue or rate limit** before launch |
| Render free (alternative) | A full wav2vec/Whisper model may not fit in memory | Prefer HF Spaces |

> Verify these limits on each provider's pricing page before launch; free tiers change.

## Hardware (training PC)

- CPU: Ryzen 5 5600X
- Motherboard: Gigabyte B450 V2
- RAM: 16GB running at 2300 (**XMP likely off; turn on XMP in BIOS for a free speed boost**)
- GPU: **RTX 3060 12GB VRAM**
- Storage: 1TB
- PSU: gold-rated; cooler; case

Verdict: enough. 16GB RAM is the tight spot, so stream audio from disk instead of loading it all.
