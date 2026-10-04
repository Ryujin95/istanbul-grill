const assert = require("node:assert/strict");
const { readFile } = require("node:fs/promises");
const path = require("node:path");
const test = require("node:test");

const app = require("../index");

test("GET /car/image/entree/:imageName only serves files inside the entree image directory", async (t) => {
  const server = app.listen(0, "127.0.0.1");
  t.after(() => server.close());

  await new Promise((resolve) => server.once("listening", resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}/car/image/entree`;

  await t.test("serves an existing menu image", async () => {
    const imagePath = path.join(__dirname, "../image/entree/houmous.png");
    const [response, expectedImage] = await Promise.all([
      fetch(`${baseUrl}/houmous.png`),
      readFile(imagePath),
    ]);

    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type"), /^image\/png/);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), expectedImage);
  });

  await t.test("returns a clean not-found response for a missing image", async () => {
    const response = await fetch(`${baseUrl}/does-not-exist.png`);

    assert.equal(response.status, 404);
    assert.deepEqual(await response.json(), { error: "Image introuvable" });
  });

  await t.test("rejects a traversal attempt outside the image directory", async () => {
    const response = await fetch(`${baseUrl}/..%2F..%2Fpackage.json`);

    assert.equal(response.status, 403);
    assert.deepEqual(await response.json(), { error: "Accès interdit" });
  });
});
