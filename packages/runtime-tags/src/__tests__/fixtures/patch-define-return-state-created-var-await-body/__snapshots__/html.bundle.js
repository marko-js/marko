// template.marko
_shells({
	a5: "a5 >>a>a1;0&D%c%;<span><!>:<!></span>",
	a: "a !a6;b%b D ;<!><!><button> </button>",
	a4: [[[["Pa", "a5"]]], ";b%;<!><!><!>"]
});
_stateful_return("a0");
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_promise = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = 1;
	const Thing = { content: _content("a0", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		const $return = n;
		_subscribe($n__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), "a1", 0);
		_resume_branch($scope2_id);
		return $return;
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", input.promise, (v) => {
				const $scope3_id = _scope_id();
				const $childScope = _peek_scope_id($scope3_id, "a", 0, 1, $scope0_id);
				let value = Thing.content({});
				_var($scope3_id, "b", $childScope, "a2");
				_patch_child_end($childScope, $scope0_id);
				_html(`<span>${_text_mark($scope3_id, "c", v, _write_guard($scope0_reason, 2), $scope0_reason, 2)}:${_text_mark($scope3_id, "d", value, 2)}</span>`);
				_scope($scope3_id, { a: _existing_scope($childScope) });
			}, 1, 0, 0, 0, $scope0_reason, 2);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a3");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a4"], $scope0_reason, 1);
	_html(`<button>${_text_mark($scope0_id, "c", n)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a6");
	$fg__input_promise && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a3", "g");
	_patch_let($scope0_id, "a7", n);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.promise,
		h: n,
		j: $n__closures
	}) || $fg__input_promise && $ui__input_show && _patch_write($scope0_id, "xg", input.promise, !_server_guard($scope0_reason, 2));
}, 1);
