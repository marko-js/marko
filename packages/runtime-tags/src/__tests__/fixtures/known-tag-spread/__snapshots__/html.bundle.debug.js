// tags/child-a/index.marko
var child_a_default = _template("__tests__/tags/child-a/index.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div>${_text_mark($scope0_id, "#text/0", input.a, _write_guard($scope0_reason, 1))} ${_text_mark($scope0_id, "#text/1", input.b, _write_guard($scope0_reason, 2) * 2)} ${_text_mark($scope0_id, "#text/2", input.c, _write_guard($scope0_reason, 3) * 2)}</div>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/child-a/index.marko", 0);
});

// tags/child-c/index.marko
var child_c_default = _template("__tests__/tags/child-c/index.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div>${_text_mark($scope0_id, "#text/0", input.a, _write_guard($scope0_reason, 1))} ${_text_mark($scope0_id, "#text/1", input.b, _write_guard($scope0_reason, 2) * 2)}</div>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/child-c/index.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const extras = {
		b: 2,
		c: 3
	};
	let n = 1;
	_html(`<button>inc ${_text_mark($scope0_id, "#text/1", n, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(170);
	const $childScope = _peek_scope_id();
	child_a_default({
		a: n,
		...extras
	});
	_set_scope_reason(10);
	const $childScope2 = _peek_scope_id();
	child_a_default({
		...extras,
		a: n
	});
	_set_scope_reason(_write_guard($scope0_reason, 0) << 1 | _write_guard($scope0_reason, 1) << 3 | _write_guard($scope0_reason, 2) << 5);
	const $childScope3 = _peek_scope_id();
	child_c_default(input.settings);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		extras,
		n,
		"#childScope/2": _existing_scope($childScope),
		"#childScope/3": _existing_scope($childScope2),
		"#childScope/4": _write_if($scope0_reason, 0) && _existing_scope($childScope3)
	}, "__tests__/template.marko", 0, {
		extras: "1:8",
		n: "2:6"
	});
}, 1);
