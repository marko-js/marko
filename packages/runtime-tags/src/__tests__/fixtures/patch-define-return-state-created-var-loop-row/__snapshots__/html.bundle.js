// template.marko
_shells({
	a: "a !a4;b%b D ;<!><!><button> </button>",
	a3: "a3 >a>a1;0&D%c%;<span><!>:<!></span>"
});
_stateful_return("a0");
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = 1;
	const Thing = { content: _content("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const $return = n;
		_subscribe($n__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a1", 0);
		_resume_branch($scope1_id);
		return $return;
	}, $scope0_id) };
	_for_of(input.items, (item) => {
		const $scope2_id = _scope_id();
		const $childScope = _peek_scope_id($scope2_id, "a", 0, 1, $scope0_id);
		let value = Thing.content({});
		_var($scope2_id, "b", $childScope, "a2");
		_patch_child_end($childScope, $scope0_id);
		_html(`<span>${_text_mark($scope2_id, "c", item, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope2_id, "d", value, 2)}</span>`);
		_scope($scope2_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "a3", $scope0_reason, 0);
	_html(`<button>${_text_mark($scope0_id, "c", n)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a4");
	_patch_let($scope0_id, "a5", n);
	_scope($scope0_id, {
		g: n,
		h: $n__closures
	});
}, 1);
