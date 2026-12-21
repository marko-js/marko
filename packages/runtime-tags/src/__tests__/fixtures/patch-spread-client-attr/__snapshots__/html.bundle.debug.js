// template.marko
const $template = "<main><div>x</div></main>";
const $walks = "D l";
const $setup = [[], ["__tests__/template.marko/effect#0", "__tests__/template.marko/effect/input_attrs#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0 __tests__/template.marko/effect/input_attrs#1;D ;<main><div>x</div></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<main><div${_attrs_partial(input.attrs, { "data-mounted": 1 }, "#div/0", $scope0_id, "div", 0, $scope0_reason, 0)}>x</div>${_el_mark($scope0_id, "#div/0")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_script($scope0_id, "__tests__/template.marko/effect/input_attrs#1");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "EventAttributes:#div/0": ["...input.attrs", "2:14"] });
}, 1);
