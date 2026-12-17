const assert = require("assert/strict");

var nodePath = require("path");
var promiseProvider =
  require("../../../__util__/async-helpers").promiseProvider;

exports.check = function (marko, markoCompiler, snapshot, done) {
  var template = marko.load(nodePath.join(__dirname, "template.marko"));
  var out = template.createOut();

  const error = new Error("User Promise Rejected Error");
  const errors = [];
  out.on("error", (err) => errors.push(err));
  out.on("finish", () => {
    assert.deepEqual(errors, [error]);
    assert
      .rejects(Promise.resolve(out), (err) => err === error)
      .then(() => done(), done);
  });

  template.render(
    {
      userPromise: promiseProvider(1, error),
    },
    out,
  );

  out.end();
};
