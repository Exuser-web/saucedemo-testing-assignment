
const { test, expect } = require('@playwright/test');

const api = 'https://reqres.in';

test('API 01 - GET users returns user list', async ({ request }) => {
  const response = await request.get(`${api}/api/users?page=2`);

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body).toHaveProperty('page');
  expect(body).toHaveProperty('data');
  expect(Array.isArray(body.data)).toBe(true);

  expect(body.data[0]).toHaveProperty('id');
  expect(body.data[0]).toHaveProperty('email');
});

test('API 02 - POST creates a user', async ({ request }) => {
  const response = await request.post(`${api}/api/users`, {
    data: {
      name: 'Pallavi',
      job: 'Software Tester',
    },
  });

  expect(response.status()).toBe(201);

  const body = await response.json();

  expect(body.name).toBe('Pallavi');
  expect(body.job).toBe('Software Tester');
  expect(body).toHaveProperty('id');
  expect(body).toHaveProperty('createdAt');
});

test('API 03 - Missing password returns validation error', async ({ request }) => {
  const response = await request.post(`${api}/api/register`, {
    data: {
      email: 'sydney@fife',
    },
  });

  expect(response.status()).toBe(400);

  const body = await response.json();

  expect(body).toHaveProperty('error');
  expect(typeof body.error).toBe('string');
});


test('API 04 - Non-existing user returns 404', async ({ request }) => {
  const response = await request.get(`${api}/api/users/23`);

  // Check HTTP status
  expect(response.status()).toBe(404);

  // Check response body
  const body = await response.json();

  // ReqRes currently returns an empty JSON object
  expect(body).toEqual({});
});

