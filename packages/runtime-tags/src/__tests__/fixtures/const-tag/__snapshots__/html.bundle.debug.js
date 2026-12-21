// template.marko
function $y() {
	return 1;
}
_resume("__tests__/template.marko/fn/$y#1", $y);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $y_getter = _hoist($scope0_id, "__tests__/template.marko/getter/y#0");
	const x = 1;
	const y = $y;
	_html(`<div>${_escape(x)}${_escape(y())}</div>${_escape(typeof $y_getter)}`);
	_scope($scope0_id, { y }, "__tests__/template.marko", 0, { y: "3:10" });
	_debug_assert_hoist(y);
}, 1);
