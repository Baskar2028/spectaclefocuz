import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { routes, services, stories } from "./src/content.js";
import { alt } from "./src/alt.js";
import { dimensions } from "./src/dimensions.js";
import chat from "./api/chat.js";

test("Portfolio routes and production metadata", () => {
  assert.equal(services.length, 5);
  assert.equal(stories.length, 3);
  const sitemap = readFileSync("dist/sitemap.xml", "utf8");
  assert.equal(new Set(routes.map((p) => p.path)).size, routes.length);
  for (const page of routes) {
    const html = readFileSync(
      "dist" + (page.path === "/" ? "/index" : page.path) + ".html",
      "utf8",
    );
    assert(
      html.includes(
        "<title>" + page.title + " | SPECTACLE FOCUZ Photography</title>",
      ),
    );
    assert(
      html.includes('name="description" content="' + page.description + '"'),
    );
    assert(html.includes('property="og:image"'));
    assert(sitemap.includes(page.path + "</loc>"));
  }
});
test("All image references have both sizes and accessibility metadata", () => {
  const ids = [
    ...routes.flatMap((p) => p.photos),
    ...readFileSync("src/App.jsx", "utf8").match(/\b\d{6,8}\b/g),
  ];
  for (const id of ids) {
    assert(alt[id] && dimensions[id], String(id));
    for (const suffix of [".webp", "-s.webp"])
      assert(existsSync("dist/photos/" + id + suffix), String(id));
  }
});
test("Assistant rejects invalid questions and limits model output to topics", async (t) => {
  const key = process.env.GROQ_API_KEY;
  process.env.GROQ_API_KEY = "test";
  t.after(() => {
    if (key) process.env.GROQ_API_KEY = key;
    else delete process.env.GROQ_API_KEY;
  });
  let response = "availability";
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({ choices: [{ message: { content: response } }] }),
  );
  const res = {
    status(code) {
      this.code = code;
      return this;
    },
    end() {
      return this.code;
    },
    json(value) {
      return value;
    },
  };
  const ask = (question) => chat({ method: "POST", body: { question } }, res);
  assert.equal(await ask(" "), 400);
  assert.deepEqual(await ask("Is Friday available?"), {
    topic: "availability",
  });
  response = "An unapproved answer";
  assert.equal(await ask("Is Friday available?"), 503);
});
test("Three film collections have 15 distinct playable assets and posters", () => {
  const collections = routes.filter((r) => r.clips);
  assert.equal(collections.length, 3);
  const ids = new Set();
  for (const { clips } of collections) {
    assert.equal(clips.length, 5);
    for (const [id, title, description] of clips) {
      assert(title && description);
      for (const suffix of [".mp4", ".webp"])
        assert(existsSync("dist/media/v" + id + suffix));
      ids.add(id);
    }
  }
  assert.equal(ids.size, 15);
});
test("Five service galleries each open with a landscape and at least six distinct portraits", () => {
  assert.deepEqual(
    services.map((s) => s.path),
    [
      "/services/pre-wedding",
      "/services/post-wedding",
      "/services/maternity",
      "/services/baby",
      "/services/product",
    ],
  );
  for (const {
    photos: [banner, ...portraits],
  } of services) {
    assert(dimensions[banner][0] > dimensions[banner][1]);
    assert(new Set(portraits).size >= 6);
    for (const id of portraits)
      assert(dimensions[id][0] < dimensions[id][1], String(id));
  }
});
