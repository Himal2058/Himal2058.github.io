import { products } from '@/data/products';
import { databaseRequest, getReviewDatabase, safeRoute } from '@/lib/customer-reviews';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function handlePOST(request: Request) {
  if (!getReviewDatabase()) return Response.json({ error: 'Online order storage is not configured.' }, { status: 503 });
  const body = await request.json().catch(() => null) as Record<string, unknown> | null;
  const customerName = String(body?.customer_name || '').trim();
  const phone = String(body?.phone || '').trim();
  const address = String(body?.delivery_address || '').trim();
  const item = body?.item && typeof body.item === 'object' ? body.item as Record<string, unknown> : null;
  if (customerName.length < 2 || phone.length < 7 || !address || !item) return Response.json({ error: 'Please provide your name, phone, address and product.' }, { status: 400 });

  // Price and product name are authoritative on the server. The client only
  // identifies the product by slug; any price/name it sends is ignored, so a
  // tampered request cannot set its own total.
  const slug = String(item.slug || '').trim();
  const product = products.find(candidate => candidate.slug === slug);
  if (!product) return Response.json({ error: 'That product is no longer available. Please refresh the page and try again.' }, { status: 400 });
  const quantity = Number(item.quantity ?? 1);
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) return Response.json({ error: 'Please choose a valid quantity.' }, { status: 400 });

  const subtotal = product.price * quantity;
  const response = await databaseRequest('', { method: 'POST', headers: { prefer: 'return=representation' }, body: JSON.stringify({
    customer_name: customerName, phone, email: String(body?.email || '').trim().slice(0, 160), delivery_address: address.slice(0, 1000),
    payment_method: String(body?.payment_method || 'cod').slice(0, 20),
    items: [{ slug: product.slug, name: product.name, quantity, price: product.price }],
    subtotal, total: subtotal, notes: String(body?.notes || '').slice(0, 500)
  }) }, 'orders');
  if (!response?.ok) {
    console.error('[forms-api] /api/orders save failed: status', response?.status ?? 'no-response');
    return Response.json({ error: 'We could not save your order. Please use WhatsApp or call the shop.' }, { status: 503 });
  }
  const [order] = await response.json().catch(() => []);
  return Response.json({ ok: true, orderNumber: order?.order_number || '' }, { status: 201 });
}

export const POST = safeRoute('/api/orders POST', handlePOST);
