const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const app = require('../app');
const Property = require('../models/Property');

let server;
let url;
let createdId;
const sample = { name: 'API test PG', type: 'PG', city: 'Bengaluru', area: 'BTM', rent: 8000, food: 1500, utilities: 500, deposit: 5000, status: 'Considering', notes: 'Test record' };

before(async () => {
  // Always use a new isolated database, never the user's actual property data.
  await mongoose.connect(process.env.TEST_MONGO_URI || 'mongodb://127.0.0.1:27017', {
    dbName: `renting_test_${Date.now()}`, serverSelectionTimeoutMS: 5000
  });
  await new Promise((resolve) => { server = app.listen(0, '127.0.0.1', resolve); });
  url = `http://127.0.0.1:${server.address().port}/api/properties`;
});

after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
  if (mongoose.connection.readyState === 1) {
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  }
});

async function send(method, path = '', data) {
  return fetch(url + path, { method, headers: { 'Content-Type': 'application/json' }, body: data ? JSON.stringify(data) : undefined });
}

test('GET returns an empty list before adding records', async () => {
  const res = await send('GET');
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), []);
});
test('POST creates a record and persists it to MongoDB', async () => {
  const res = await send('POST', '', sample);
  assert.equal(res.status, 201);
  const property = await res.json();
  createdId = property._id;
  assert.equal(property.name, sample.name);
  assert.equal((await Property.findById(createdId)).rent, 8000);
});
test('GET lists the created property', async () => {
  const res = await send('GET');
  const list = await res.json();
  assert.equal(list.length, 1);
  assert.equal(list[0]._id, createdId);
});
test('PUT updates the rent and status in MongoDB', async () => {
  const res = await send('PUT', '/' + createdId, { ...sample, rent: 9000, status: 'Shortlisted' });
  assert.equal(res.status, 200);
  const property = await Property.findById(createdId);
  assert.equal(property.rent, 9000);
  assert.equal(property.status, 'Shortlisted');
});
test('POST rejects invalid cost and does not create another record', async () => {
  const res = await send('POST', '', { ...sample, rent: -1 });
  assert.equal(res.status, 400);
  assert.equal(await Property.countDocuments(), 1);
});
test('PUT rejects invalid ID and DELETE handles missing record', async () => {
  assert.equal((await send('PUT', '/wrong', sample)).status, 400);
  assert.equal((await send('DELETE', '/000000000000000000000001')).status, 404);
});
test('DELETE removes the record from MongoDB', async () => {
  assert.equal((await send('DELETE', '/' + createdId)).status, 200);
  assert.equal(await Property.findById(createdId), null);
  assert.deepEqual(await (await send('GET')).json(), []);
});
