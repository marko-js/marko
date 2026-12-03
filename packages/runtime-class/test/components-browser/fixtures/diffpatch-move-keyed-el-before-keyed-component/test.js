var assert = require("assert/strict");

module.exports = function (helpers) {
  var component = helpers.mount(require.resolve("./index"), {});
  var root = component.getEl("root");
  var childA = component.getComponent("a");

  component.state.order = ["x", "a", "b"];
  component.update();

  assert.equal(root.textContent, "xab");
  assert.equal(component.getComponent("a"), childA);
  assert.equal(childA.isDestroyed(), false);
};
