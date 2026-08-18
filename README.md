# Vaani Voice Biometrics & Speech Service

FastAPI microservice that owns everything ML-related for Vaani:

| Endpoint       | Purpose                                                                 | Model |
|----------------|--------------------------------------------------------------------------|-------|
| `POST /enroll`   | Turn 3 spoken samples into a stored voiceprint                         | SpeechBrain `spkrec-ecapa-voxceleb` (ECAPA-TDNN) |
| `POST /verify`   | Compare a fresh sample against a stored voiceprint before money moves  | same |
| `POST /transcribe` | Speech-to-text + "send \<amount\> to \<name\>" intent parsing        | faster-whisper (`small`, CTranslate2) |

## Why these two models

- **SpeechBrain ECAPA-TDNN** (`speechbrain/spkrec-ecapa-voxceleb`) is the standard
  open-source speaker-verification model — trained on VoxCeleb1+2, ships as a
  ready-to-use SpeechBrain `EncoderClassifier` checkpoint, produces a 192-dim
  embedding per utterance. Effectively the reference baseline everyone else
  benchmarks against.
- **faster-whisper** (CTranslate2 reimplementation of OpenAI Whisper) was chosen for
  the "no compatibility issues" requirement specifically: it's a single `pip install`,
  runs fully on CPU with int8 quantization, and has no CUDA/NeMo dependency chain.
  NVIDIA Parakeet/Canary post better WER/throughput numbers on a GPU box (see
  Hugging Face's Open ASR Leaderboard) but pull in the NeMo toolkit; swap
  `transcription.py`'s `get_model()` for one of those, or a hosted STT API, if you
  move this to GPU infrastructure later.

## Requirements

- **Python 3.10 or 3.11** (SpeechBrain/torch compatibility is best on these)
- **ffmpeg on PATH** — required to decode the `audio/webm` clips the browser's
  `MediaRecorder` produces (`apt install ffmpeg` / `brew install ffmpeg`)
- ~2GB free disk for model weights on first run (ECAPA-TDNN ~80MB, Whisper `small`
  ~500MB) — both download from Hugging Face once and cache locally, so subsequent
  runs work offline

## Setup

```bash
python -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload --port 8000
```

The first `/enroll` or `/transcribe` call (or process startup, since both models are
warmed up in the `lifespan` handler) will download the model weights — expect that
first request to take longer.

## Notes on accuracy in this build

- `MATCH_THRESHOLD = 0.45` in `voiceprint.py` is a reasonable starting point for
  cosine similarity on ECAPA embeddings, not a number backed by this project's own
  FAR/FRR testing — tune it against real enrollment/impostor recordings before
  relying on it for anything beyond a demo.
- The payment-intent parser in `transcription.py` is regex-based on purpose (fast,
  auditable, zero extra model cost) — it handles "send/pay \<amount\> to \<name or
  phone\>" style phrasing well but isn't a general NLU system.
- Voice **verification** fails closed: if this service is unreachable, `verifyVoice()`
  on the Next.js side returns no-match, so a payment is never authorized without a
  real check. Voice **transcription** fails open: if it's unreachable, the Send Money
  form just stays empty for manual entry — it's a convenience, not a security gate.
