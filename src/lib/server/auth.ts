// SERVER ONLY — imported by API routes, never by the app.
import { createClerkClient, verifyToken } from "@clerk/backend";

const secretKey = process.env.CLERK_SECRET_KEY;

export const clerk = createClerkClient({ secretKey });

// Thrown when a request has no valid Clerk session. Routes turn it into a 401.
export class UnauthorizedError extends Error {}

// Thrown when a signed-in user asks for something that isn't theirs. Routes turn it into a 403.
export class ForbiddenError extends Error {}

// Reads the Clerk session token the app sends as "Authorization: Bearer <token>"
// and returns the signed-in user's id. The app never tells us who the user is.
export async function requireUserId(request: Request): Promise<string> {
  if (!secretKey) throw new Error("Add CLERK_SECRET_KEY to your .env file");

  const token = request.headers.get("authorization")?.replace("Bearer ", "");
  if (!token) throw new UnauthorizedError("Missing session token");

  try {
    const payload = await verifyToken(token, { secretKey });
    return payload.sub;
  } catch {
    throw new UnauthorizedError("Invalid session token");
  }
}

// One place to turn thrown errors into JSON responses for every route.
export function errorResponse(error: unknown) {
  if (error instanceof UnauthorizedError) {
    return Response.json({ error: "Please sign in again." }, { status: 401 });
  }
  if (error instanceof ForbiddenError) {
    return Response.json({ error: "You can't do that." }, { status: 403 });
  }
  console.error(error);
  return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
}
