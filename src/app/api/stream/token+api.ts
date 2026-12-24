import { errorResponse, requireUserId } from "@/lib/server/auth";
import { createStreamToken, upsertStreamUser } from "@/lib/server/stream";

// POST /api/stream/token
// Gives the signed-in Clerk user a Stream token. The app's Stream client calls
// this when it connects and again whenever the token expires.
export async function POST(request: Request) {
  try {
    const userId = await requireUserId(request);
    await upsertStreamUser(userId);

    return Response.json({ token: createStreamToken(userId) });
  } catch (error) {
    return errorResponse(error);
  }
}
