const assert = require("assert/strict");

const nodePath = require("path");
const toWebStream = require("../../../../src/node_modules/@internal/create-readable/index-browser.js");

exports.check = async function (marko, markoCompiler, snapshot, done) {
  const template = marko.load(nodePath.join(__dirname, "template.marko"));
  const consumers = {
    callback: (input) =>
      new Promise((resolve, reject) => {
        template.render(input, (err) => (err ? reject(err) : resolve()));
      }),
    renderToString: (input) =>
      new Promise((resolve, reject) => {
        template.renderToString(input, (err) =>
          err ? reject(err) : resolve(),
        );
      }),
    promise: (input) => template.render(input),
    iterator: async (input) => {
      for await (const _ of template.render(input));
    },
    toReadable: (input) =>
      new Response(template.render(input).toReadable()).text(),
    webStream: (input) => new Response(toWebStream.call(template, input)).text(),
  };

  try {
    for (const [name, consume] of Object.entries(consumers)) {
      const first = Promise.withResolvers();
      const second = Promise.withResolvers();
      const consumed = consume({
        first: first.promise,
        second: second.promise,
      });

      first.reject(new Error("first"));
      await assert.rejects(consumed, /^Error: first/, name);

      // An error that nothing listens for is thrown, which fails the test.
      second.reject(new Error("second"));
      await new Promise(setImmediate);
    }
    done();
  } catch (err) {
    done(err);
  }
};
