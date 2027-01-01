const assert = require("assert/strict");

const http = require("http");
const nodePath = require("path");
const { PassThrough } = require("stream");

exports.check = function (marko, markoCompiler, snapshot, done) {
  const sync = marko.load(nodePath.join(__dirname, "sync.marko"));
  const template = marko.load(nodePath.join(__dirname, "template.marko"));
  const nextTurn = () => new Promise(setImmediate);

  function sink() {
    const calls = [];
    return {
      calls,
      write: (html) => calls.push(html),
      end: () => calls.push("END"),
    };
  }

  function render() {
    const first = Promise.withResolvers();
    const second = Promise.withResolvers();
    return {
      first,
      second,
      result: template.render({ first: first.promise, second: second.promise }),
    };
  }

  (async () => {
    // A render which waits on nothing is a single write, before `pipe` returns.
    const whole = sink();
    sync.render({ name: "Frank" }).pipe(whole);
    assert.deepEqual(whole.calls, ["<div>Hello Frank</div>", "END"]);

    const chunked = sink();
    chunked.flush = () => chunked.calls.push("FLUSH");
    const streamed = render();
    streamed.result.pipe(chunked);
    assert.deepEqual(chunked.calls, []);
    await nextTurn();
    streamed.first.resolve("first");
    await nextTurn();
    await nextTurn();
    streamed.second.resolve("second");
    await streamed.result;
    assert.deepEqual(chunked.calls, [
      "<div>start</div>",
      "FLUSH",
      "first",
      "FLUSH",
      "second",
      "FLUSH",
      "END",
    ]);

    // A failed render closes the stream, and reports its first error once.
    const destroyed = new PassThrough();
    const errors = [];
    destroyed.on("error", (err) => errors.push(err.message.split("\n")[0]));
    const failed = render();
    failed.result.pipe(destroyed);
    failed.first.reject(new Error("first"));
    failed.second.reject(new Error("second"));
    await nextTurn();
    await nextTurn();
    assert.deepEqual(errors, ["first"]);
    assert.equal(destroyed.destroyed, true);

    // With nowhere to report it, the error is thrown once the stream is ended.
    const bare = sink();
    const unreported = render();
    unreported.result.pipe(bare);
    assert.throws(() => unreported.result.emit("error", new Error("unreported")), {
      message: "unreported",
    });
    assert.deepEqual(bare.calls, ["END"]);

    // A response is cut off, so the client can tell the page is incomplete.
    const server = http.createServer((_, res) => {
      const { first, result } = render();
      result.pipe(res.on("error", () => {}));
      setTimeout(() => first.reject(new Error("first")), 20);
    });
    await new Promise((resolve) => server.listen(0, resolve));
    try {
      const res = await fetch(`http://localhost:${server.address().port}`);
      await assert.rejects(res.text());
    } finally {
      server.close();
    }
  })().then(() => done(), done);
};
