import { t as _t } from "marko/src/runtime/vdom/index.js";
const _marko_componentType = "__tests__/template.marko",
  _marko_template = _t(_marko_componentType);
export default _marko_template;
import _legacyParent from "./components/legacy-parent.marko";
import _marko_tag from "marko/src/runtime/helpers/render-tag.js";
import "./template.component-browser.js";
import { f as _marko_renderer } from "marko/src/runtime/vdom/index.js";
import { r as _marko_registerComponent } from "marko/src/runtime/components/registry.js";
import _marko_split_component from "./template.component-browser.js";
_marko_registerComponent(_marko_componentType, () => _marko_split_component);
const _marko_component = {};
_marko_split_component.renderer = _marko_template._ = _marko_renderer(function (input, out, _componentDef, _component, state, $global) {
  out.be("div", null, "0", _component, null, 0);
  _marko_tag(_legacyParent, {}, out, _componentDef, "1");
  out.ee();
}, {
  t: _marko_componentType,
  s: true,
  d: true
}, _marko_component);
import _marko_defineComponent from "marko/src/runtime/components/defineComponent.js";
_marko_template.Component = _marko_defineComponent(_marko_component, _marko_template._);