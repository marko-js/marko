// template.marko
_shells({ a: "a !a3;0& D ;<button> </button>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const A = { content: _content("a1", ({ calc }) => {
		_scope_id();
		_scope_reason();
		return calc;
	}, $scope0_id) };
	let s = 0;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "a", 0, 1);
	let v = A.content({ calc: _resume_scoped(function() {
		return s + typeof v;
	}, "a0", $scope0_id) });
	_var($scope0_id, "b", $childScope, "a2");
	_patch_child_end();
	_html(`<button>${_text_mark($scope0_id, "d", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a3");
	_patch_let($scope0_id, "a4", s);
	_scope($scope0_id, {
		h: s,
		i: v,
		a: _existing_scope($childScope)
	});
}, 1);
