// theme.ts
const base = "color:blue";

// template.marko
const $template = /*@__PURE__*/ (() => `<div style="${_attr_style_text(base)}"></div>`)();
const $walks = " b";
const $setup = [[]];
_shells({ "__tests__/template.marko": `__tests__/template.marko; ;${(() => `<div style="${_attr_style_text(base)}"></div>`)()}` });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div${_attr_style_items([base], { color: input.tint }, $scope0_id, "#div/0", $scope0_reason, 0)}></div>${_el_mark($scope0_id, "#div/0", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
