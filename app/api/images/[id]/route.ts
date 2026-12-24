import { sql } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const rows = await sql`
    SELECT data, mime_type FROM product_images WHERE id = ${id}
  `;
  const img = rows[0];
  if (!img) {
    return new Response("Not found", { status: 404 });
  }

  const buffer = Buffer.from(img.data, "base64");

  return new Response(buffer, {
    headers: {
      "Content-Type": img.mime_type,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}