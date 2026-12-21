// tags/one.marko
_shells({ b: "b,<i>one</i>" });
var one_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	_html("<i>one</i>");
	return input.a + "!";
});

// tags/two.marko
_shells({ d: "d,<b>two</b>" });
var two_default = _template("d", (input) => {
	_scope_reason();
	_scope_id();
	_html("<b>two</b>");
	return input.a + "?";
});

// tags/thing.marko
const $setup = [[]];
_shells({ c: "c," });
var thing_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	return input.k;
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a2: [[
		[],
		[],
		["c>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b10${_w0}&bD l`)("")};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<span> </span>`)("")}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_which__OR__input_a2 = _unfilled_if($scope0_reason, 2), $ui__input_show__OR__input_a = _unfilled_if($scope0_reason, 1), $ui__input_show__OR__input_which = _unfilled_if($scope0_reason, 0), $fg__input_which = _filled_guard($scope0_reason, 5), $fg__input_a = _filled_guard($scope0_reason, 6), $cg__input_show = _client_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $ui__input_which__OR__input_a = _unfilled_if($scope0_reason, 2);
			const $inputwhichonetwo_scope = _peek_scope_id();
			let x = _dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 2) ? 0 : input.which ? one_default : two_default, { a: input.a }, 1, 0, 0, 1, $scope0_reason, 2);
			_var($scope1_id, "b", $inputwhichonetwo_scope, "a0");
			const $childScope = _peek_scope_id($scope1_id, "c", 1, $ui__input_which__OR__input_a && 1);
			let value = thing_default({ k: x });
			$ui__input_which__OR__input_a && _var($scope1_id, "d", $childScope, "a1");
			_patch_child_end();
			_html(`<span>${_text_mark($scope1_id, "e", value, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</span>`);
			_patch_render($scope1_id, "a5", ((_filled_guard($scope0_reason, 5) ? " ^e" : "") + (_filled_guard($scope0_reason, 6) ? " ^f" : "")).slice(1), $scope0_reason, 2);
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id),
				c: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 4), 1, 0, 0, ["a2"], $scope0_reason, 4);
	$fg__input_which && $cg__input_show && _patch_render($scope0_id, "a3", "e");
	$fg__input_a && $cg__input_show && _patch_render($scope0_id, "a4", "f");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_show__OR__input_a || $ui__input_which__OR__input_a2) && input.which,
		f: _write_if($scope0_reason, 0) && ($ui__input_show__OR__input_which || $ui__input_which__OR__input_a2) && input.a
	}) || ($fg__input_which && $ui__input_show__OR__input_a && _patch_write($scope0_id, "xe", input.which, !_server_guard($scope0_reason, 5)), $fg__input_a && $ui__input_show__OR__input_which && _patch_write($scope0_id, "xf", input.a, !_server_guard($scope0_reason, 6)));
}, 1);
