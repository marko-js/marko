// styles.css.ts
const item = "x";
const on = "x";

// template.marko
const $class = [_attr_class("x"), _attr_class(`${"x"} ${"x"}`)];
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let on = false;
	_html(`<div${$class[on ? 1 : 0]}></div>${_el_mark($scope0_id, "#div/0")}<button></button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { on }, "__tests__/template.marko", 0, { on: "2:6" });
}, 1);
