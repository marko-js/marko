// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "#text/0", input.a0, _write_guard($scope0_reason, 2))}</p><p>${_text_mark($scope0_id, "#text/1", input.a1, _write_guard($scope0_reason, 3))}</p><p>${_text_mark($scope0_id, "#text/2", input.a2, _write_guard($scope0_reason, 4))}</p><p>${_text_mark($scope0_id, "#text/3", input.a3, _write_guard($scope0_reason, 5))}</p><p>${_text_mark($scope0_id, "#text/4", input.a4, _write_guard($scope0_reason, 6))}</p><p>${_text_mark($scope0_id, "#text/5", input.a5, _write_guard($scope0_reason, 7))}</p><p>${_text_mark($scope0_id, "#text/6", input.a6, _write_guard($scope0_reason, 8))}</p><p>${_text_mark($scope0_id, "#text/7", input.a7, _write_guard($scope0_reason, 9))}</p><p>${_text_mark($scope0_id, "#text/8", input.a8, _write_guard($scope0_reason, 10))}</p><p>${_text_mark($scope0_id, "#text/9", input.a9, _write_guard($scope0_reason, 11))}</p><p>${_text_mark($scope0_id, "#text/10", input.a10, _write_guard($scope0_reason, 12))}</p><p>${_text_mark($scope0_id, "#text/11", input.a11, _write_guard($scope0_reason, 13))}</p><p>${_text_mark($scope0_id, "#text/12", input.a12, _write_guard($scope0_reason, 14))}</p><p>${_text_mark($scope0_id, "#text/13", input.a13, _write_guard($scope0_reason, 15))}</p><p>${_text_mark($scope0_id, "#text/14", input.a14, _write_guard($scope0_reason, 16))}</p><p>${_text_mark($scope0_id, "#text/15", input.a15, _write_guard($scope0_reason, 17))}</p><p>${_text_mark($scope0_id, "#text/16", input.a16, _write_guard($scope0_reason, 18))}</p><p>${_text_mark($scope0_id, "#text/17", input.a15 + input.a16, _write_guard($scope0_reason, 0))}</p>`);
	_write_if($scope0_reason, 1) && _scope($scope0_id, {
		input_a15: _write_if($scope0_reason, 18) && input.a15,
		input_a16: _write_if($scope0_reason, 17) && input.a16
	}, "__tests__/tags/child.marko", 0, {
		input_a15: ["input.a15"],
		input_a16: ["input.a16"]
	});
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let x = 0;
	_set_scope_reason(40);
	const $childScope = _peek_scope_id();
	child_default({
		a0: x,
		a1: 1,
		a2: 2,
		a3: 3,
		a4: 4,
		a5: 5,
		a6: 6,
		a7: 7,
		a8: 8,
		a9: 9,
		a10: 10,
		a11: 11,
		a12: 12,
		a13: 13,
		a14: 14,
		a15: 15,
		a16: 16
	});
	_html(`<button id=inc>${_text_mark($scope0_id, "#text/2", x)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		x,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { x: "1:6" });
}, 1);
