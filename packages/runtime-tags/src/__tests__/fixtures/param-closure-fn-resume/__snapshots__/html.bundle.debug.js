// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const bar = _resume_scoped(function(test) {
		return input.c + test;
	}, "__tests__/tags/child.marko/fn/$bar#0", $scope0_id);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<div>${_text_mark($scope1_id, "#text/0", bar("foo"), _write_guard($scope0_reason, 1))}</div>`);
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/child.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", _write_guard($scope0_reason, 0), _write_guard($scope0_reason, 2), 0, 0, 1);
	_write_if($scope0_reason, 2) && _scope($scope0_id, {
		input_c: input.c,
		bar
	}, "__tests__/tags/child.marko", 0, {
		input_c: ["input.c"],
		bar: "1:8"
	});
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = false;
	_set_scope_reason(34);
	const $childScope = _peek_scope_id();
	child_default({
		show,
		c: "c"
	});
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		show,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { show: "1:6" });
}, 1);
