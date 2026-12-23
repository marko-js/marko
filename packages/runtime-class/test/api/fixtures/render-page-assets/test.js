const assert = require("assert");
const nodePath = require("path");
const { withPageAssets } = require("../../../../src/runtime/helpers/load-tag");

const wait = (body) => `<await(input.wait)><@then>${body}</@then></await>`;

// `|` is where the assets belong in the whole page, and in the first chunk of
// one that streams while it waits.
const pages = [
  ["<!doctype html><html><head/><body/></html>", "<!doctype html><html><head>|</head><body></body></html>"],
  ["<!doctype html><html><body/></html>", "<!doctype html><html>|<body></body></html>"],
  ["<!doctype html><html><p/></html>", "<!doctype html>|<html><p></p></html>"],
  ["<!doctype html><p/>", "<!doctype html>|<p></p>"],
  ["<p/>", "|<p></p>"],
  [`<!doctype html><html>${wait("<body/>")}</html>`, "<!doctype html><html>|<body></body></html>", "<!doctype html>|<html>"],
  [`<!doctype html>${wait("<html><head/></html>")}`, "<!doctype html><html><head>|</head></html>", "<!doctype html>|"],
];

exports.check = function (marko, markoCompiler, snapshot, done) {
  checkPages(marko).then(() => done(), done);
};

async function checkPages(marko) {
  for (const [i, [src, expected, firstChunk]] of pages.entries()) {
    const template = marko.load(
      nodePath.join(__dirname, `page-${i}.marko`),
      src,
      { linkAssets: { runtime: "asset-runtime", onAsset() {} } },
    );
    const page = withPageAssets("page", template, (_global, type) =>
      type === "block" ? "|" : "",
    );

    // Without its page entry a template has no assets.
    assert.equal(
      String(await template.render({ wait: Promise.resolve() })),
      expected.replace("|", ""),
    );
    assert.equal(
      String(await page.render({ wait: Promise.resolve() })),
      expected,
    );

    if (firstChunk) {
      let resolve;
      const chunks = [];
      const wait = new Promise((r) => (resolve = r));
      for await (const chunk of page.render({ wait })) {
        chunks.push(chunk);
        resolve();
      }
      assert.equal(chunks[0], firstChunk);
      assert.equal(chunks.join("").split("|").length, 2);
    } else {
      // Nothing ends a sync render, so what the page itself does not place is
      // written after it.
      const sync = page.renderSync({}).toString();
      assert.equal(sync, page.renderToString({}));
      assert.equal(sync.replace("|", ""), expected.replace("|", ""));
      assert.match(sync, /^<!doctype html>.*\||^<p><\/p>\|/);
    }
  }
}
