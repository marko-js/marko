// template.marko
_shells({ a: "a !a4;0&0& D ;<button> </button>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $b_getter = _hoist($scope0_id, "a2");
	const A = { content: _content("a3", ({ calc }) => {
		_scope_id();
		_scope_reason();
		return calc;
	}, $scope0_id) };
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	let a = A.content({ calc: _resume_scoped(function() {
		return typeof $b_getter;
	}, "a0", $scope0_id) });
	_patch_child_end();
	_set_scope_reason(0);
	const $childScope2 = _peek_scope_id($scope0_id, "c", 1);
	let b = A.content({ calc: _resume_scoped(function() {
		return typeof a;
	}, "a1", $scope0_id) });
	_patch_child_end();
	_html(`<button>${_text_mark($scope0_id, "f", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope0_id, "e")}`);
	_script($scope0_id, "a4");
	_patch_write($scope0_id, "wj", a, 1);
	_patch_write($scope0_id, "wk", b, 1);
	_scope($scope0_id, {
		j: a,
		k: b,
		a: _existing_scope($childScope),
		c: _existing_scope($childScope2)
	});
}, 1);
