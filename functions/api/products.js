export async function onRequestGet(context) {
  const { results } = await context.env.DB.prepare(
    "SELECT * FROM products ORDER BY id DESC"
  ).all();

  return Response.json(results);
}

export async function onRequestPost(context) {
  const data = await context.request.json();

  const { shop, name, price, category, image_url, product_url } = data;

  if (!shop || !name || !price || !category || !product_url) {
    return Response.json({ error: "필수 항목을 입력하세요." }, { status: 400 });
  }

  await context.env.DB.prepare(
    `INSERT INTO products (shop, name, price, category, image_url, product_url)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).bind(shop, name, price, category, image_url || "", product_url).run();

  return Response.json({ success: true });
}