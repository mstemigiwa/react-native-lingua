import { getLanguageByCode } from "@/data/languages";
import { getLessonById } from "@/data/lessons";
import { errorResponse, requireUserId } from "@/lib/server/auth";
import {
  AI_TEACHER_USER_ID,
  CALL_TYPE,
  stream,
  upsertStreamUser,
  upsertTeacherUser,
} from "@/lib/server/stream";

// POST /api/stream/call  { lessonId }
// Creates a new audio call for this learner + lesson and returns its id.
// The app then joins it with its own Stream client.
export async function POST(request: Request) {
  try {
    const userId = await requireUserId(request);
    const { lessonId } = (await request.json()) as { lessonId?: string };

    // Look the lesson up on the server so the call always matches real lesson data.
    const lesson = lessonId ? getLessonById(lessonId) : undefined;
    if (!lesson) {
      return Response.json({ error: "Lesson not found." }, { status: 404 });
    }
    const language = getLanguageByCode(lesson.languageCode);

    // Both people on the call must exist in Stream before they can be members.
    await Promise.all([upsertStreamUser(userId), upsertTeacherUser()]);

    // A fresh call each time: End Call ends it for everyone, and an ended call
    // can't be joined again. The timestamp keeps ids unique.
    // Ids allow letters, numbers, "_" and "-" (max 64 chars); Clerk ids already fit.
    const callId = `lesson-${lesson.id}-${userId}-${Date.now().toString(36)}`;

    await stream.video.call(CALL_TYPE, callId).getOrCreate({
      data: {
        created_by_id: userId,
        // In audio_room only admins/hosts may publish audio, so both the
        // learner and the AI teacher are admins.
        members: [
          { user_id: userId, role: "admin" },
          { user_id: AI_TEACHER_USER_ID, role: "admin" },
        ],
        // Everything the AI teacher needs travels with the call. The agent
        // reads it when it joins (see vision-agent/main.py).
        custom: {
          lesson_id: lesson.id,
          lesson_title: lesson.title,
          language_code: lesson.languageCode,
          language_name: language?.name,
          goal: lesson.goal,
          vocabulary: lesson.vocabulary,
          phrases: lesson.phrases,
          ai_teacher: {
            persona: lesson.aiTeacher.persona,
            instructions: lesson.aiTeacher.instructions,
            opening_line: lesson.aiTeacher.openingLine,
          },
        },
        // Mic on, sound on the loudspeaker. (The app turns the camera off itself:
        // Stream rejects a partial video override.)
        settings_override: {
          audio: { mic_default_on: true, default_device: "speaker" },
        },
      },
    });

    return Response.json({ callType: CALL_TYPE, callId });
  } catch (error) {
    return errorResponse(error);
  }
}
