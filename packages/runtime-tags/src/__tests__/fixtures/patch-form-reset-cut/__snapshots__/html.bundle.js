// template.marko
const $setup = [[["Pa", "a0"]]];
_shells({
	a0: "a0;D ;<form method=POST action=/send><input name=msg></form>",
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_await($scope0_id, "a", input.thread, (thread) => {
		const $scope1_id = _scope_id();
		_html(`<form method=POST action=/send><input${_attr_input_value($scope1_id, "a", thread, 0, 1, $scope0_reason, 0)} name=msg>${_el_mark($scope1_id, "a", _write_guard($scope0_reason, 0))}</form>`);
		_scope($scope1_id, {});
	}, 1, 0, 1, 0, $scope0_reason, 0);
}, 1);
