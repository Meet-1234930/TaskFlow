/**
 * task.test.js
 * ------------------------------------------------------------------
 * Smoke tests for the /api/tasks endpoints, using Node's built-in
 * test runner (node --test) and native fetch — zero extra test
 * dependencies required.
 *
 * Run with: npm test
 * ------------------------------------------------------------------
 */

const { test, before, after } = require("node:test");
const assert = require("node:assert");
const app = require("../src/app");

let server;
let baseUrl;

before(() => {
  server = app.listen(0); // port 0 = let the OS pick a free port
  const { port } = server.address();
  baseUrl = `http://localhost:${port}`;
});

after(() => {
  server.close();
});

test("GET /api/health returns 200 and success:true", async () => {
  const res = await fetch(`${baseUrl}/api/health`);
  const body = await res.json();

  assert.strictEqual(res.status, 200);
  assert.strictEqual(body.success, true);
});

test("GET /api/tasks returns a list of tasks", async () => {
  const res = await fetch(`${baseUrl}/api/tasks`);
  const body = await res.json();

  assert.strictEqual(res.status, 200);
  assert.strictEqual(body.success, true);
  assert.ok(Array.isArray(body.data));
});

test("POST /api/tasks with valid data creates a task (201)", async () => {
  const res = await fetch(`${baseUrl}/api/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "Write tests", priority: "high" }),
  });
  const body = await res.json();

  assert.strictEqual(res.status, 201);
  assert.strictEqual(body.data.title, "Write tests");
  assert.strictEqual(body.data.completed, false);
});

test("POST /api/tasks without a title returns 400", async () => {
  const res = await fetch(`${baseUrl}/api/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ description: "missing title" }),
  });
  const body = await res.json();

  assert.strictEqual(res.status, 400);
  assert.strictEqual(body.success, false);
});

test("GET /api/tasks/:id for a non-existent id returns 404", async () => {
  const res = await fetch(`${baseUrl}/api/tasks/999999`);
  const body = await res.json();

  assert.strictEqual(res.status, 404);
  assert.strictEqual(body.success, false);
});

test("GET /api/tasks/:id with a non-numeric id returns 400", async () => {
  const res = await fetch(`${baseUrl}/api/tasks/not-a-number`);
  const body = await res.json();

  assert.strictEqual(res.status, 400);
  assert.strictEqual(body.success, false);
});

test("PUT /api/tasks/:id updates an existing task", async () => {
  const created = await fetch(`${baseUrl}/api/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "Original title" }),
  }).then((r) => r.json());

  const res = await fetch(`${baseUrl}/api/tasks/${created.data.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed: true }),
  });
  const body = await res.json();

  assert.strictEqual(res.status, 200);
  assert.strictEqual(body.data.completed, true);
  assert.strictEqual(body.data.title, "Original title");
});

test("DELETE /api/tasks/:id removes a task (204)", async () => {
  const created = await fetch(`${baseUrl}/api/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "Temporary task" }),
  }).then((r) => r.json());

  const res = await fetch(`${baseUrl}/api/tasks/${created.data.id}`, {
    method: "DELETE",
  });

  assert.strictEqual(res.status, 204);

  const followUp = await fetch(`${baseUrl}/api/tasks/${created.data.id}`);
  assert.strictEqual(followUp.status, 404);
});
