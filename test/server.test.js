import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "../src/server.js";

async function postRun(t, body) {
  const server = createServer().listen(0, "127.0.0.1");
  t.after(() => new Promise((resolve) => server.close(resolve)));
  await new Promise((resolve, reject) => {
    server.once("listening", resolve);
    server.once("error", reject);
  });
  const res = await fetch(`http://127.0.0.1:${server.address().port}/api/run`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Connection: "close" },
    body: JSON.stringify(body),
  });
  return { status: res.status, data: await res.json() };
}

for (const [name, body] of [
  ["missing", {}],
  ["empty", { scenarioPath: "" }],
  ["spaces-only", { scenarioPath: "   " }],
  ["tab/newline-only", { scenarioPath: "\t\n" }],
  ["non-string", { scenarioPath: 42 }],
]) {
  test(`POST /api/run rejects ${name} scenarioPath with 400`, async (t) => {
    const { status, data } = await postRun(t, body);
    assert.equal(status, 400);
    assert.deepEqual(data, { error: "scenarioPath is required" });
  });
}

test("POST /api/run trims whitespace around scenarioPath", async (t) => {
  const { data } = await postRun(t, { scenarioPath: "  ../outside.json  " });
  assert.equal(data.error, "Scenario path must be inside the workspace directory: ../outside.json");
});
