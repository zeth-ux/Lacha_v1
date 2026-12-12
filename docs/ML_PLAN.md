# ML Plan: Kecek

**Rule: Imran writes this part himself.** The data export, cleaning, training script, evaluation and error analysis are what interviewers will ask about. Use Claude here only to explain concepts and errors, after reading the stack trace yourself first.

## 1. The ML problem

- **Task:** speech-to-text (ASR) for spoken Kelantanese, then translation to standard Malay.
- **Type:** true **low-resource** problem. No dataset exists; we build one.
- **Approach:** fine-tune a pre-trained model (do not train from scratch): **Whisper small** or **MMS**, with **LoRA**.
- **Main metric:** **word error rate (WER)**. Character error rate (CER) is a useful extra given non-standard Kelate spelling.
- **Headline result:** WER before (plain Whisper) vs after, and WER at each data milestone (1, 3, 5 hours, more if possible).

## 2. PC setup

Hardware: Ryzen 5 5600X, 16GB RAM, RTX 3060 12GB, 1TB.

- [ ] Turn on **XMP** in BIOS (RAM running at 2300 suggests it's off).
- [ ] **Windows + WSL2 Ubuntu** (easier, supports CUDA). Dual-boot Ubuntu is the alternative.
- [ ] Install the **NVIDIA driver** on Windows (WSL2 uses it).
- [ ] Install **conda or uv**.
- [ ] Install **PyTorch with CUDA**, then `transformers`, `datasets`, `peft`, `accelerate` (plus `evaluate`/`jiwer` for WER, `wandb`).
- [ ] Sanity check: `torch.cuda.is_available()` is True and the 3060 shows up.
- [ ] Run plain Whisper on your own 30 clips → record the **"before" WER** in `DECISIONS.md`.

## 3. Data pipeline

1. **Export** weekly from Supabase: only **verified** clips (2+ yes votes of 3) with their transcripts and metadata (prompt, district, age range, gender, anonymous device ID, consent flags).
2. **Clean:** resample to 16 kHz mono, trim silence, drop clips outside 3 to 8 s, fix transcripts, normalise Kelate spelling conventions (document your choices).
3. **Split by speaker, not by clip.** Use the anonymous device ID as the speaker key. Otherwise the same voice ends up in train and test and WER looks better than it really is (speaker leakage).
4. Consider also holding out by **district** to see how the model handles places it hasn't heard much.
5. **Storage:** keep audio in `ml/data/`, which is gitignored. **Never commit audio.**
6. **RAM:** with 16GB, **stream data from disk**; don't load all audio at once.

## 4. Training settings for the RTX 3060 (12GB)

- Whisper small + **LoRA** + **fp16 mixed precision**.
- **Batch size 8 to 16** (use gradient accumulation if needed).
- Expect **about 1 to 3 hours per run** on 5 to 10 hours of audio.
- Log every run to **Weights & Biases**.
- Retrain **weekly** as new verified data arrives.
- Starting reference: Hugging Face blog post **"Fine-Tune Whisper For Multilingual ASR"**.

## 5. Evaluation

- [ ] Baseline WER with plain Whisper (and MMS if comparing).
- [ ] WER after each data milestone → **"more data, better model" chart** (best interview slide).
- [ ] Per-district and per-age-range breakdowns where data allows.
- [ ] **Error analysis:** listen to the worst clips. What fails: rare words, fast speech, noise, specific districts?
- [ ] Collect **funny fails** for social posts (also a feature idea).
- [ ] Record all findings in `DECISIONS.md`.

## 6. Serving

- Push model to **Hugging Face Hub**.
- `api/`: **FastAPI in Docker on Hugging Face Spaces** (free CPU), using **faster-whisper / CTranslate2** for speed (quantized ONNX was an earlier option).
- Workflow: export from Supabase → train locally → evaluate WER → push model to HF → the Space reloads it.
- Add a simple **rate limit or queue** before any big Threads post.
- Audio sent for prediction only (Meter, translator) should be deleted after prediction unless the user opts in to contribute it.

## 7. Translation (v3)

- Start with **rules from a word list** (Kelate → standard Malay).
- Later try a **small LLM** or a fine-tuned model.
- Possible source of word list: the friend's dictionary (terjemahlahh.com), if teaming up.

## 8. DECISIONS.md entries to write

- Why Whisper (or MMS) and not training from scratch
- Why LoRA
- How audio length and silence are handled
- How the data was split (speaker-based) and why
- Spelling normalisation choices for Kelate transcripts
- Baseline vs fine-tuned WER, and the milestone chart
- What the error analysis showed

## 9. Publishing on Hugging Face: pros and cons

| | |
|---|---|
| **Pros** | Recruiters can open it and see the work is real. Other researchers may use or cite it, or collaborate. "First open spoken Kelantanese dataset" is a line very few students can claim. Others can build on it. |
| **Cons** | Privacy risk: voices can identify people, so you need solid consent and a delete option. Cleaning takes effort. Someone could misuse it. Once public, it can't really be taken back. |

**Current call:**
- **Model weights:** publish. ✅
- **Dataset:** decide later. Only **verified clips from users who opted in to public release** (separate checkbox at recording time). Middle ground: keep audio private, publish the model + a write-up.
- If published: include a **data card**.
- Status: **open question.**

## 10. Write-up

"Fine-tuning Whisper on N hours of Kelantanese: what worked". Post on LinkedIn and Threads. Possible paper or workshop submission in year 3 (low-resource dialect speech is publishable).
