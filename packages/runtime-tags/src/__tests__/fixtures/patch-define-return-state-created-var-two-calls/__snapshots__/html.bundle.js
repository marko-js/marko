// template.marko
_shells({
	a: "a !a8;b%b D ;<!><!><button> </button>",
	a6: "a6 >a>a1;0&b%bD ;<!><!><span class=out> </span>",
	a5: "a5 >>a>a1 >>c>a1 a10;0&0&D%c%c%;<span class=in><!>:<!>:<!></span>"
});
_stateful_return("a0");
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_a = _unfilled_if($scope0_reason, 1), $fg__input_b = _filled_guard($scope0_reason, 2);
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
		if (input.a) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "a", 0, 1, $scope0_id);
			let x = Thing.content({});
			_var($scope1_id, "b", $childScope, "a2");
			_patch_child_end($childScope, $scope0_id);
			_if(() => {
				if (input.b) {
					const $scope3_id = _scope_id();
					const $childScope2 = _peek_scope_id($scope3_id, "a", 1, 1, $scope0_id);
					let y = Thing.content({});
					_var($scope3_id, "b", $childScope2, "a3");
					_patch_child_end($childScope2, $scope0_id);
					const $childScope3 = _peek_scope_id($scope3_id, "c", 2, 1, $scope0_id);
					let z = Thing.content({});
					_var($scope3_id, "d", $childScope3, "a4");
					_patch_child_end($childScope3, $scope0_id);
					_html(`<span class=in>${_text_mark($scope3_id, "e", x)}:${_text_mark($scope3_id, "f", y, 2)}:${_text_mark($scope3_id, "g", z, 2)}</span>`);
					_scope($scope3_id, {
						_: _scope_with_id($scope1_id),
						a: _existing_scope($childScope2),
						c: _existing_scope($childScope3)
					});
					return 0;
				}
			}, $scope1_id, "c", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a5"], $scope0_reason, 2);
			_html(`<span class=out>${_text_mark($scope1_id, "d", x)}</span>`);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a7");
			_scope($scope1_id, {
				e: _write_if($scope0_reason, 2) && x,
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a6"], $scope0_reason, 1);
	_html(`<button>${_text_mark($scope0_id, "c", n)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a8");
	$fg__input_b && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a7", "g");
	_patch_let($scope0_id, "a9", n);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 1) && ($ui__input_a || _unfilled_if($scope0_reason, 2)) && input.b,
		h: n,
		j: $n__closures
	}) || $fg__input_b && $ui__input_a && _patch_write($scope0_id, "xg", input.b, !_server_guard($scope0_reason, 2));
}, 1);
