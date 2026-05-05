import { Hono } from 'hono';
import { db } from '@kacchi/database';

const app = new Hono();

app.get('/', (c) => c.text('Order Service is Up!'));

app.post('/orders', async (c) => {
  const body = await c.req.json();
  const { userId, totalAmount } = body;

  try {
    // One transaction: Save Order + Save Outbox Message
    const result = await db.$transaction(async (tx) => {
      const order = await tx.order.create({
        data: {
          userId,
          totalAmount,
          status: 'PENDING',
        },
      });

      await tx.outbox.create({
        data: {
          type: 'ORDER_CREATED',
          payload: JSON.stringify(order),
          status: 'PENDING',
        },
      });

      return order;
    });

    return c.json({ success: true, order: result }, 201);
  } catch (e) {
    return c.json({ success: false, error: e.message }, 500);
  }
});

export default {
  port: 3001, // Use a different port than your web-client
  fetch: app.fetch,
};