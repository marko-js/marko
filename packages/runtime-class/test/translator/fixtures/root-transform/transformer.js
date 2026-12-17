"use strict";

const t = require("@marko/compiler/types");

module.exports = {
  Identifier(path) {
    if (path.node.name === "before") {
      path.replaceWith(t.identifier("after"));
    }
  },
};
