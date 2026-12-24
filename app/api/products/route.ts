import { sql } from "@/lib/db";

export async function GET() {
  try {
    const rows = await sql`
      SELECT id, name, subtitle, category, price, stock, image_url, visible
      FROM products
      WHERE visible = true
      ORDER BY created_at DESC
    `;

    return Response.json({ products: rows });
  } catch (error) {
    console.error("Fetch public products error:", error);
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}