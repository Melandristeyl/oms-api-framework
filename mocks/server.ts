import express from 'express';
import bodyParser from 'body-parser';

const app = express();
app.use(bodyParser.json());

// In-memory storage
let orders: any[] = [];

/* ========================
   POST /orders
======================== */
app.post('/orders', (req, res) => {
  const { customer, items } = req.body;

  if (!customer || customer.trim() === '') {
    return res.status(400).send({ error: 'Customer is required' });
  }

  if (!items || items <= 0) {
    return res.status(400).send({ error: 'Items must be greater than 0' });
  }

  const order = {
    id: Date.now(),
    status: 'CREATED',
    customer,
    items
  };

  orders.push(order);

  res.status(201).send(order);
});

/* ========================
   GET /orders
======================== */
app.get('/orders', (req, res) => {
  res.status(200).send(orders);
});

/* ========================
   GET /orders/:id
======================== */
app.get('/orders/:id', (req, res) => {
  const order = orders.find(o => o.id == req.params.id);

  if (!order) {
    return res.status(404).send({ error: 'Order not found' });
  }

  res.status(200).send(order);
});

/* ========================
   PUT /orders/:id/status
======================== */
app.put('/orders/:id/status', (req, res) => {
  const order = orders.find(o => o.id == req.params.id);

  if (!order) {
    return res.status(404).send({ error: 'Order not found' });
  }

  const { status } = req.body;

  if (!status) {
    return res.status(400).send({ error: 'Status is required' });
  }

  order.status = status;

  res.status(200).send(order);
});

/* ========================
   START SERVER (LAST)
======================== */
app.listen(3000, () => {
  console.log('Mock OMS API running on http://localhost:3000');
});