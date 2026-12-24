import { getCurrentUser } from "@/lib/session";
import { sql } from "@/lib/db";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    if (!file) {
      return Response.json({ error: "No file uploaded" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const base64 = buffer.toString("base64");
    const id = crypto.randomUUID();

    await sql`
      INSERT INTO product_images (id, data, mime_type)
      VALUES (${id}, ${base64}, ${file.type})
    `;

    return Response.json({ url: `/api/images/${id}` });
  } catch (error) {
    console.error("Upload error:", error);
    return Response.json({ error: "Upload failed" }, { status: 500 });
  }
}