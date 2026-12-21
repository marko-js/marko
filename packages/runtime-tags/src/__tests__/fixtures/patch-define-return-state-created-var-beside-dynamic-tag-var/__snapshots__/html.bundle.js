// tags/one.marko
_shells({ b: "b,<i>one</i>" });
var one_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	_html("<i>one</i>");
	return input.a + "!";
});

// tags/two.marko
_shells({ c: "c,<b>two</b>" });
var two_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	_html("<b>two</b>");
	return input.a + "?";
});

// template.marko
_shells({
	a: "a !a0;b%b D ;<!><!><button> </button>",
	a6: "a6 >a>a4;0&b1bD%c%;<!><!><p><!>:<!></p>"
});
_stateful_return("a3");
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_which__OR__input_a = _unfilled_if($scope0_reason, 2), $ui__input_show__OR__input_a = _unfilled_if($scope0_reason, 1), $ui__input_show__OR__input_which = _unfilled_if($scope0_reason, 0), $fg__input_which = _filled_guard($scope0_reason, 5), $fg__input_a = _filled_guard($scope0_reason, 6), $cg__input_show = _client_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = 1;
	const Thing = { content: _content("a3", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		const $return = n;
		_subscribe($n__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), "a4", 0);
		_resume_branch($scope2_id);
		return $return;
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "a", 0, 1, $scope0_id);
			let a = Thing.content({});
			_var($scope1_id, "b", $childScope, "a1");
			_patch_child_end($childScope, $scope0_id);
			const $inputwhichonetwo_scope = _peek_scope_id();
			let x = _dynamic_tag($scope1_id, "c", _client_renders($scope0_reason, 2) ? 0 : input.which ? one_default : two_default, { a: input.a }, 9, 0, 0, 1, $scope0_reason, 2);
			_var($scope1_id, "d", $inputwhichonetwo_scope, "a2");
			_html(`<p>${_text_mark($scope1_id, "e", a)}:${_text_mark($scope1_id, "f", x, _write_guard($scope0_reason, 2) * 2, $scope0_reason, 2)}</p>`);
			_patch_render($scope1_id, "a9", ((_filled_guard($scope0_reason, 5) ? " ^g" : "") + (_filled_guard($scope0_reason, 6) ? " ^h" : "")).slice(1), $scope0_reason, 2);
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 3) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 4), 1, 0, 0, ["a6"], $scope0_reason, 4);
	_html(`<button>${_text_mark($scope0_id, "c", n)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	$fg__input_which && $cg__input_show && _patch_render($scope0_id, "a7", "g");
	$fg__input_a && $cg__input_show && _patch_render($scope0_id, "a8", "h");
	_patch_let($scope0_id, "a5", n);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 1) && ($ui__input_show__OR__input_a || $ui__input_which__OR__input_a) && input.which,
		h: _write_if($scope0_reason, 0) && ($ui__input_show__OR__input_which || $ui__input_which__OR__input_a) && input.a,
		i: n,
		l: $n__closures
	}) || ($fg__input_which && $ui__input_show__OR__input_a && _patch_write($scope0_id, "xg", input.which, !_server_guard($scope0_reason, 5)), $fg__input_a && $ui__input_show__OR__input_which && _patch_write($scope0_id, "xh", input.a, !_server_guard($scope0_reason, 6)));
}, 1);
