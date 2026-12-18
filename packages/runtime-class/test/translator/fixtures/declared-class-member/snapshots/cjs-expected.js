"use strict";

exports.__esModule = true;
var $index = require("marko/src/runtime/html/index.js");
const _marko_componentType = "__tests__/template.marko",
  _marko_template = (0, $index.t)(_marko_componentType);
exports.default = _marko_template;
class MyClass {
  y = 2;
}
const _marko_component = {
  onCreate() {
    this.y = 2
  }
};
_marko_template._ = (0, $index.f)(function (input, out, _componentDef, _component, state, $global) {}, {
  t: _marko_componentType,
  d: true
}, _marko_component);