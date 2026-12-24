import { getCurrentUser } from "@/lib/session";
import { sql } from "@/lib/db";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const rows = await sql`
      SELECT id, name, areas, fee, delivery_time, active
      FROM delivery_zones
      ORDER BY created_at ASC
    `;
    return Response.json({ zones: rows });
  } catch (error) {
    console.error("Fetch zones error:", error);
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const { name, areas, fee, delivery_time, active } = await request.json();
    if (!name?.trim()) {
      return Response.json({ error: "Zone name is required" }, { status: 400 });
    }

    const rows = await sql`
      INSERT INTO delivery_zones (name, areas, fee, delivery_time, active)
      VALUES (${name.trim()}, ${areas ?? []}, ${fee ?? 0}, ${delivery_time ?? null}, ${active ?? true})
      RETURNING id, name, areas, fee, delivery_time, active
    `;
    return Response.json({ zone: rows[0] }, { status: 201 });
  } catch (error) {
    console.error("Create zone error:", error);
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const { id, name, areas, fee, delivery_time, active } = await request.json();

    const rows = await sql`
      UPDATE delivery_zones
      SET name = ${name},
          areas = ${areas ?? []},
          fee = ${fee ?? 0},
          delivery_time = ${delivery_time ?? null},
          active = ${active ?? true}
      WHERE id = ${id}
      RETURNING id, name, areas, fee, delivery_time, active
    `;

    if (!rows[0]) {
      return Response.json({ error: "Zone not found" }, { status: 404 });
    }
    return Response.json({ zone: rows[0] });
  } catch (error) {
    console.error("Update zone error:", error);
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const { id } = await request.json();
    await sql`DELETE FROM delivery_zones WHERE id = ${id}`;
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Delete zone error:", error);
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}