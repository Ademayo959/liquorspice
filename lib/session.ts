import "server-only";
import { cookies } from "next/headers";
import { sql } from "@/lib/db";

const SESSION_DAYS = 7;

export async function createSession(userId: string) {
  const sessionId = crypto.randomUUID();
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);

  await sql`
    INSERT INTO sessions (id, user_id, expires_at)
    VALUES (${sessionId}, ${userId}, ${expiresAt})
  `;

  (await cookies()).set("session", sessionId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
}

export async function getCurrentUser() {
  const sessionId = (await cookies()).get("session")?.value;
  if (!sessionId) return null;

  const rows = await sql`
    SELECT u.id, u.full_name, u.email, u.role
    FROM sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.id = ${sessionId} AND s.expires_at > NOW()
  `;

  return rows[0] ?? null;
}

export async function deleteSession() {
  const sessionId = (await cookies()).get("session")?.value;
  if (sessionId) {
    await sql`DELETE FROM sessions WHERE id = ${sessionId}`;
  }
  (await cookies()).delete("session");
}