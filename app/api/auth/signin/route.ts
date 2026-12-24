import { sql } from "@/lib/db";
import { signInSchema } from "@/lib/validation";
import { verifyPassword } from "@/lib/password";
import { createSession } from "@/lib/session";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const parsed = signInSchema.safeParse(body);
  if (!parsed.success) {
    const fields = parsed.error.issues.map((i) => ({
      field: String(i.path[0]),
      message: i.message,
    }));
    return Response.json({ error: "Please check the form", fields }, { status: 400 });
  }

  const { email, password } = parsed.data

  try {
    const rows = await sql`
    SELECT full_name, id, email, password_hash, role FROM users WHERE email = ${email}
    `;
    const user = rows[0]
    if (!user) {
      return Response.json({ error: "Invalid email or password" }, { status: 401 })
    }
    const verifiedPassword = await verifyPassword(password, user.password_hash)
    if (!verifiedPassword) {
      return Response.json({ error: "Invalid Email or Password" }, { status: 401 })
    }

    await createSession(user.id);

    return Response.json(
      { message: "sign in successful", role: user.role },
      { status: 200 }
    );
  } catch (error) {
    console.error("Sign in failed:", error);
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }

}