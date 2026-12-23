const assert = require("assert");
const nodePath = require("path");
const { withPageAssets } = require("../../../../src/runtime/helpers/load-tag");

exports.check = function (marko, markoCompiler, snapshot, done) {
  const page = withPageAssets(
    "page",
    marko.load(nodePath.join(__dirname, "template.marko")),
    (_global, type, id) => `<!--${type} ${id}-->`,
  );
  const html = "<h1>Hello Marko</h1><!--block page--><!--defer page-->";

  assert.equal(page.renderToString({ name: "Marko" }), html);
  assert.equal(page.renderSync({ name: "Marko" }).toString(), html);
  done();
};
