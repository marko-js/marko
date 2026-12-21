// styles.css.ts
const base = "on";

// template.marko
const $template = /*@__PURE__*/ (() => `<div class="${"on"}"></div>`)();
const $walks = " b";
const $setup = [[]];
_shells({ "__tests__/template.marko": `__tests__/template.marko; ;${(() => `<div class="${"on"}"></div>`)()}` });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div${_attr_class_items("on", { on: input.on }, $scope0_id, "#div/0", $scope0_reason, 0)}></div>${_el_mark($scope0_id, "#div/0", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
