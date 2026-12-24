"""
AI language teacher — a voice-only Vision Agent.

The Expo app creates an `audio_room` Stream call for a lesson
(src/app/api/stream/call+api.ts) and packs the lesson into the call's `custom`
data: language, title, goal, vocabulary, phrases and the teacher prompt. The app
then asks this server to join (src/app/api/agent/start+api.ts). The agent reads
that data, goes live, and teaches through OpenAI Realtime.

Run:
    uv run main.py run      # one agent in the console (opens a demo call)
    uv run main.py serve    # HTTP server: POST /calls/{call_id}/sessions
"""

from pathlib import Path
from typing import Any

from dotenv import load_dotenv
from getstream.models import MemberRequest
from vision_agents.core import Agent, AgentLauncher, Runner, User
from vision_agents.plugins import getstream, openai

# Reuse the app's .env (STREAM_API_KEY, STREAM_API_SECRET, OPENAI_API_KEY).
load_dotenv(Path(__file__).resolve().parent.parent / ".env")

# Must match AI_TEACHER_USER_ID in src/lib/server/stream.ts.
AGENT_USER_ID = "ai-teacher"

# The teacher always speaks this language and teaches the lesson's language through it.
INSTRUCTION_LANGUAGE = "English"

# Used when a call has no lesson attached (e.g. `uv run main.py run`).
DEFAULT_LANGUAGE = "Spanish"


def format_items(items: list[dict[str, Any]], key: str) -> str:
    """One bullet per word/phrase: `- hola (OH-lah) = hello`."""
    lines = []
    for item in items:
        text = item.get(key, "")
        pronunciation = f" ({item['pronunciation']})" if item.get("pronunciation") else ""
        lines.append(f"- {text}{pronunciation} = {item.get('translation', '')}")
    return "\n".join(lines)


def build_instructions(custom: dict[str, Any]) -> str:
    """Turns the lesson the app attached to the call into the teacher's instructions."""
    language = str(custom.get("language_name") or DEFAULT_LANGUAGE)
    teacher = custom.get("ai_teacher") or {}
    vocabulary = custom.get("vocabulary") or []
    phrases = custom.get("phrases") or []

    sections = [
        teacher.get("persona")
        or f"You are Lingo, a friendly, upbeat {language} teacher on a voice call.",
        f'Today\'s lesson: "{custom["lesson_title"]}".' if custom.get("lesson_title") else "",
        f"Lesson goal: {custom['goal']}" if custom.get("goal") else "",
        f"How to run the lesson: {teacher['instructions']}" if teacher.get("instructions") else "",
        f"Vocabulary to teach:\n{format_items(vocabulary, 'word')}" if vocabulary else "",
        f"Phrases to practise:\n{format_items(phrases, 'text')}" if phrases else "",
        f"""Rules:
- Always speak {INSTRUCTION_LANGUAGE}. Only use {language} for the words and
  phrases you are teaching, then explain them in {INSTRUCTION_LANGUAGE}.
- Keep every turn short: one or two sentences, then let the learner talk.
- Teach one small thing at a time, using only the vocabulary and phrases above.
  Say the {language} slowly, explain it, and ask the learner to repeat it.
- Gently correct pronunciation and grammar. Praise effort.
- If the learner asks you to speak another language, politely stay in {INSTRUCTION_LANGUAGE}.""",
    ]
    return "\n\n".join(section for section in sections if section)


def create_agent() -> Agent:
    return Agent(
        edge=getstream.Edge(),
        agent_user=User(id=AGENT_USER_ID, name="AI Teacher"),
        instructions=build_instructions({}),
        # Voice only: no video is sent to OpenAI or published to the call.
        llm=openai.Realtime(send_video=False),
    )


async def join_call(agent: Agent, call_type: str, call_id: str, **kwargs) -> None:
    call = await agent.create_call(call_type, call_id)

    # In audio_room only admins/hosts can publish audio, and nobody is heard
    # until the call goes live. The app already adds us as admin; doing it here
    # too keeps `uv run main.py run` and older calls working.
    await call.update_call_members(
        update_members=[MemberRequest(user_id=agent.agent_user.id, role="admin")]
    )
    call_data = (await call.get()).data.call
    if call_type == "audio_room" and call_data.backstage:
        await call.go_live()

    # Read the lesson the app attached when it created the call.
    custom = call_data.custom or {}
    agent.llm.set_instructions(build_instructions(custom))

    teacher = custom.get("ai_teacher") or {}
    opening_line = teacher.get("opening_line")
    language = custom.get("language_name") or DEFAULT_LANGUAGE

    # Leaving this block waits for the call to end.
    async with agent.join(call):
        if opening_line:
            await agent.responses.create(
                f'Start the lesson by saying: "{opening_line}" Then teach the first word.'
            )
        else:
            await agent.responses.create(
                f"Greet the learner in {INSTRUCTION_LANGUAGE}, say you'll teach them "
                f"{language} today, and teach the first word."
            )


if __name__ == "__main__":
    Runner(AgentLauncher(create_agent=create_agent, join_call=join_call)).cli()
