const assert = require("node:assert/strict");
const test = require("node:test");

const app = require("../index");

test("GET /health returns the API status with CORS headers", async (t) => {
  const server = app.listen(0, "127.0.0.1");
  t.after(() => server.close());

  await new Promise((resolve) => server.once("listening", resolve));
  const { port } = server.address();
  const response = await fetch(`http://127.0.0.1:${port}/health`, {
    headers: { Origin: "https://istanbul-grill-hytk.vercel.app" },
  });

  assert.equal(response.status, 200);
  assert.equal(response.headers.get("access-control-allow-origin"), "*");
  assert.deepEqual(await response.json(), { status: "ok" });
});
