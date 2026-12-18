"use strict";

exports.__esModule = true;
var $index = require("marko/src/runtime/html/index.js");
const _marko_componentType = "__tests__/template.marko",
  _marko_template = (0, $index.t)(_marko_componentType);
exports.default = _marko_template;
const _marko_component = {};
_marko_template._ = (0, $index.f)(function (input, out, _componentDef, _component, state, $global) {
  out.w("<html-script>");
  out.w("\n  console.log(\"hi\");\n");
  out.w("</html-script>");
  out.w("<html-style>");
  out.w("\n  div { color: green }\n");
  out.w("</html-style>");
}, {
  t: _marko_componentType,
  i: true,
  d: true
}, _marko_component);