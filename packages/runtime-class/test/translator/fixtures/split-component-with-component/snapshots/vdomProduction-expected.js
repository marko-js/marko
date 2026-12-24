import { t as _t } from "marko/dist/runtime/vdom/index.js";
const _marko_componentType = "d$S5SyZ",
  _marko_template = _t(_marko_componentType);
export default _marko_template;
import _marko_constElement from "marko/dist/runtime/vdom/helpers/const-element.js";
const _marko_node = _marko_constElement("div", null, 0);
import "./template.component.js";
import "./template.component-browser.js";
import _marko_component from "./template.component.js";
import { f as _marko_renderer } from "marko/dist/runtime/vdom/index.js";
import { r as _marko_registerComponent } from "marko/dist/runtime/components/registry.js";
import _marko_split_component from "./template.component-browser.js";
_marko_registerComponent(_marko_componentType, () => _marko_split_component);
const _marko_component2 = _marko_component;
_marko_split_component.renderer = _marko_template._ = _marko_renderer(function (input, out, _componentDef, _component, state, $global) {
  out.n(_marko_node, _component);
}, {
  t: _marko_componentType,
  s: true
}, _marko_component2);
import _marko_defineComponent from "marko/dist/runtime/components/defineComponent.js";
_marko_template.Component = _marko_defineComponent(_marko_component2, _marko_template._);