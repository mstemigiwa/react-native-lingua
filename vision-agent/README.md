# vision-agent

The voice-only AI language teacher. Python, [Vision Agents](https://visionagents.ai) 0.9, OpenAI Realtime for the LLM, Stream Edge for transport.

## Setup

Uses the app's `../.env`:

```
STREAM_API_KEY=...
STREAM_API_SECRET=...
OPENAI_API_KEY=...
```

```bash
cd vision-agent
uv sync
```

## Run

```bash
uv run main.py run     # one agent + a demo call in the browser
uv run main.py serve   # HTTP server on :8000
```

With `serve` running, the app sends the teacher in by itself: Start Call →
`POST /api/agent/start` (Expo API route) → `POST {VISION_AGENT_URL}/calls/<call_id>/sessions`.
End Call or leaving the screen → `POST /api/agent/stop` → `DELETE .../sessions/<session_id>`.
`VISION_AGENT_URL` (default `http://localhost:8000`) is read only by the API routes.

To try it by hand:

```bash
curl -X POST localhost:8000/calls/<call_id>/sessions \
  -H "Content-Type: application/json" -d '{"call_type":"audio_room"}'
```

## What the agent reads

Calls are `audio_room`. `src/app/api/stream/call+api.ts` adds the learner and
`ai-teacher` as **admins** (only admins/hosts can publish audio) and puts the
lesson in the call's `custom` data:

| Field | Used for |
|---|---|
| `language_name`, `lesson_title`, `goal` | lesson context |
| `vocabulary`, `phrases` | what to teach (with pronunciation + translation) |
| `ai_teacher.persona` / `.instructions` | the teacher's prompt |
| `ai_teacher.opening_line` | the first thing it says |

On join the agent makes sure it's an admin, calls `go_live` if the call is
still backstage, then teaches. It always speaks English and teaches the lesson's language through it.
