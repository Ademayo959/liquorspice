import { getCurrentUser } from "@/lib/session";
import { sql } from "@/lib/db";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const { name, subtitle, category, price, stock, visible, image } = await request.json();

    const rows = await sql`
      INSERT INTO products (name, subtitle, category, price, stock, image_url, visible)
      VALUES (${name}, ${subtitle}, ${category}, ${price}, ${stock}, ${image}, ${visible})
      RETURNING id
    `;

    return Response.json({ id: rows[0].id }, { status: 201 });
  } catch (error) {
    console.error("Create product error:", error);
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}

export async function GET() {
  // 1. Check the user is an admin (you already know this pattern)
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    // 2. Query Neon for all products
    const rows = await sql`
      SELECT id, name, subtitle, category, price, stock, image_url, visible
      FROM products
      ORDER BY created_at DESC
    `;

    // 3. Return them as JSON
    return Response.json({ products: rows });
  } catch (error) {
    console.error("Fetch products error:", error);
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const { id, name, subtitle, category, price, stock, visible } = await request.json();

    const rows = await sql`
      UPDATE products
      SET name = ${name},
          subtitle = ${subtitle},
          category = ${category},
          price = ${price},
          stock = ${stock},
          visible = ${visible}
      WHERE id = ${id}
      RETURNING id, name, subtitle, category, price, stock, image_url, visible
    `;

    if (!rows[0]) {
      return Response.json({ error: "Product not found" }, { status: 404 });
    }

    return Response.json({ product: rows[0] });
  } catch (error) {
    console.error("Update product error:", error);
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}
