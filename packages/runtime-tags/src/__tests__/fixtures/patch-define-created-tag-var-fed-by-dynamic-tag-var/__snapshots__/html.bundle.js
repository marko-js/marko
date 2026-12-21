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
const $Thing_content__walks = "D l";
const $Thing_content__template = "<b> </b>";
_shells({
	a: "a !a0;b%b D ;<!><!><button> </button>",
	a6: `a6 >c>a4;${/*@__PURE__*/ ((_w0) => `b1b0${_w0}&D l`)($Thing_content__walks)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<span> </span>`)($Thing_content__template)}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_which__OR__input_a2 = _unfilled_if($scope0_reason, 2), $ui__input_show__OR__input_a = _unfilled_if($scope0_reason, 1), $ui__input_show__OR__input_which = _unfilled_if($scope0_reason, 0), $fg__input_which = _filled_guard($scope0_reason, 5), $fg__input_a = _filled_guard($scope0_reason, 6), $cg__input_show = _client_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = 1;
	const Thing = { content: _content("a3", ({ k }) => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope2_id, "a", n)}</b>`);
		const $return = k;
		_subscribe($n__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), "a4");
		return $return;
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $ui__input_which__OR__input_a = _unfilled_if($scope0_reason, 2);
			const $inputwhichonetwo_scope = _peek_scope_id();
			let x = _dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 2) ? 0 : input.which ? one_default : two_default, { a: input.a }, 1, 0, 0, 1, $scope0_reason, 2);
			_var($scope1_id, "b", $inputwhichonetwo_scope, "a1");
			const $childScope = _peek_scope_id($scope1_id, "c", 1, $ui__input_which__OR__input_a && 1, $scope0_id);
			let value = Thing.content({ k: x });
			$ui__input_which__OR__input_a && _var($scope1_id, "d", $childScope, "a2");
			_patch_child_end($childScope, $scope0_id);
			_html(`<span>${_text_mark($scope1_id, "e", value, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</span>`);
			_patch_render($scope1_id, "a9", ((_filled_guard($scope0_reason, 5) ? " ^g" : "") + (_filled_guard($scope0_reason, 6) ? " ^h" : "")).slice(1), $scope0_reason, 2);
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 3) && _scope_with_id($scope0_id),
				c: _existing_scope($childScope)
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
		g: _write_if($scope0_reason, 1) && ($ui__input_show__OR__input_a || $ui__input_which__OR__input_a2) && input.which,
		h: _write_if($scope0_reason, 0) && ($ui__input_show__OR__input_which || $ui__input_which__OR__input_a2) && input.a,
		i: n,
		l: $n__closures
	}) || ($fg__input_which && $ui__input_show__OR__input_a && _patch_write($scope0_id, "xg", input.which, !_server_guard($scope0_reason, 5)), $fg__input_a && $ui__input_show__OR__input_which && _patch_write($scope0_id, "xh", input.a, !_server_guard($scope0_reason, 6)));
}, 1);
