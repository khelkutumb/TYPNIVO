# Optional Unsloth typing coach

Typnivo's core typing engine remains browser-based. This integration adds an optional AI review after a timed test. It calls an Unsloth model that is already being served through Unsloth's OpenAI-compatible `/v1/chat/completions` endpoint.

**This integration does not train or fine-tune a model.** It performs inference only. A separate, deliberate LoRA/QLoRA training workflow can be considered later with curated coaching examples that do not contain learners' personal typing history.

## What is sent

Only the following session summary is sent, and only after the learner presses **Get session feedback**:

- Language code, session mode, difficulty and text format
- Duration, WPM, CPM and accuracy
- Counts of correct and incorrect characters

The passage, the learner's typed text, individual mistakes, clipboard contents and local session history are not sent. The browser never receives the Unsloth API key. If the coach is not configured, timed and untimed practice continue to work as before.

## Configure Cloudflare Pages

In the Cloudflare Pages project, add these environment variables for the relevant environment:

| Variable | Value |
| --- | --- |
| `UNSLOTH_COACH_ENABLED` | `1` |
| `UNSLOTH_API_BASE_URL` | HTTPS origin of your Unsloth API, with no path, query or trailing endpoint |
| `UNSLOTH_API_KEY` | A dedicated inference-only Unsloth API key, stored as a secret |
| `UNSLOTH_MODEL` | Exact model identifier exposed by the running Unsloth API |

The endpoint must be reachable by the Cloudflare Pages Function over HTTPS. For a machine on a private network, use a controlled authenticated tunnel or private connectivity design; do not expose an unauthenticated inference server directly to the public internet.

The function calls `POST /v1/chat/completions` on that origin. Confirm the exact model identifier and API key against your running Unsloth deployment before enabling the flag.

## Security and operations

1. Create a dedicated inference-only API key. Do not use an administrator or training key.
2. Do not enable server-side tools for this coach endpoint. It only needs text generation.
3. Keep the Unsloth API behind HTTPS and an access policy or controlled tunnel.
4. Add a Cloudflare rate-limiting rule for `POST /api/coach` before enabling the feature publicly. Each request consumes inference resources.
5. Set the Pages environment variables, deploy, and verify that `GET /api/coach` returns `{ "enabled": true }`.
6. Complete a timed test and explicitly request feedback. Check that the API logs contain no passage or typed text.

If the model service is down or not configured, the coach reports that it is unavailable without interrupting or blocking a typing test. The Pages Function validates same-origin requests, bounds request and response sizes, applies a timeout, and returns generic upstream errors.

## Design note

The coach panel borrows AXON's technical restraint from the MotionSites reference library: compact monospace metadata, clear hierarchy and one quiet accent. Typnivo's existing portal-opening hero and swipeable practice deck remain its main visual signature; the coach is a supporting interaction, not a competing animation.
