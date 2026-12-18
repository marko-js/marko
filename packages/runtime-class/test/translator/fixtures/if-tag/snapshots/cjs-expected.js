"use strict";

exports.__esModule = true;
var $index = require("marko/src/runtime/html/index.js");
const _marko_componentType = "__tests__/template.marko",
  _marko_template = (0, $index.t)(_marko_componentType);
exports.default = _marko_template;
const _marko_component = {};
_marko_template._ = (0, $index.f)(function (input, out, _componentDef, _component, state, $global) {
  if (a + b) {
    out.w("Hello");
  }
  if (a, b) {
    out.w("World");
  }
  out.w("<div>");
  if (x) {
    out.w("A");
  } else if (y) {
    out.w("B");
  } else {
    out.w("C");
  }
  out.w("</div>");
}, {
  t: _marko_componentType,
  i: true,
  d: true
}, _marko_component);