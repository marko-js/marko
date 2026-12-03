var assert = require("assert/strict");

module.exports = function (helpers) {
  var component = helpers.mount(require.resolve("./index"), {});
  var root = component.getEl("root");
  var removedExtraEl = root.querySelector(".extra");

  component.state.showGrid = false;
  component.update();

  component.state.showGrid = true;
  component.state.showExtra = false;
  component.update();

  component.state.showExtra = true;
  component.update();

  assert.equal(root.querySelector(".grid").textContent, "extraab");
  assert.notEqual(root.querySelector(".extra"), removedExtraEl);
};
