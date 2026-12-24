import { sql } from "@/lib/db";
import { hashPassword } from "@/lib/password";
import { signUpSchema } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const parsed = signUpSchema.safeParse(body);
  if (!parsed.success) {
    const fields = parsed.error.issues.map((i) => ({
      field: String(i.path[0]),
      message: i.message,
    }));
    return Response.json({ error: "Please check the form", fields }, { status: 400 });
  }

  const { fullName, email, phone, password } = parsed.data;
  const passwordHash = await hashPassword(password);

  try {
    const rows = await sql`
      INSERT INTO users (full_name, email, phone, password_hash, age_confirmed_at, terms_accepted_at)
      VALUES (${fullName}, ${email}, ${phone || null}, ${passwordHash}, now(), now())
      RETURNING id, full_name, email, role
    `;
    return Response.json({ user: rows[0] }, { status: 201 });
  } catch (error: any) {
    if (error?.code === "23505") {
      return Response.json({ error: "An account with this email already exists" }, { status: 409 });
    }
    console.error("Sign up failed:", error);
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}