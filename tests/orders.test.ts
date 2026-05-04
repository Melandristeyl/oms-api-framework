import assert from 'assert';

Feature('Orders API');

Before(({ I }) => {
  I.haveRequestHeaders({
    Authorization: 'Bearer fake-token'
  });
});

// ✅ Happy path
Scenario('Create order successfully', async ({ I }) => {

  const response = await I.sendPostRequest('/orders', {
    customer: 'Test User',
    items: 2
  });

  console.log(response.data);

  assert.equal(response.status, 201);
  assert.equal(response.data.status, 'CREATED');
});

// ✅ Data-driven negative tests
const invalidOrders = [
  { customer: '', items: 2 },
  { customer: 'Test User', items: 0 }
];

invalidOrders.forEach((data) => {
  Scenario(`Invalid order test: ${JSON.stringify(data)}`, async ({ I }) => {

    const response = await I.sendPostRequest('/orders', data);

    assert.equal(response.status, 400);
  });
});

// ✅ Get all orders
Scenario('Get all orders', async ({ I }) => {

  const response = await I.sendGetRequest('/orders');

  assert.equal(response.status, 200);
  assert.ok(Array.isArray(response.data));
});

// ✅ Get order by ID (MISSING BEFORE)
Scenario('Get order by ID', async ({ I }) => {

  const createRes = await I.sendPostRequest('/orders', {
    customer: 'Test User',
    items: 2
  });

  const orderId = createRes.data.id;

  const response = await I.sendGetRequest(`/orders/${orderId}`);

  assert.equal(response.status, 200);
  assert.equal(response.data.id, orderId);
});

// ✅ Update order status (ONLY ONCE)
Scenario('Update order status', async ({ I }) => {

  const createRes = await I.sendPostRequest('/orders', {
    customer: 'Test User',
    items: 2
  });

  const orderId = createRes.data.id;

  const response = await I.sendPutRequest(`/orders/${orderId}/status`, {
    status: 'SHIPPED'
  });

  assert.equal(response.status, 200);
  assert.equal(response.data.status, 'SHIPPED');
});