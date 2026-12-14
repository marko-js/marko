// tags/panel.marko
const $template = "<!><!><!>";
const $setup = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b1: "b1;D ;<em> </em>"
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_a__OR__input_b = _unfilled_if($scope0_reason, 2), $ui__input_show__OR__input_b = _unfilled_if($scope0_reason, 1), $ui__input_show__OR__input_a = _unfilled_if($scope0_reason, 0), $fg__input_a = _filled_guard($scope0_reason, 5), $fg__input_b = _filled_guard($scope0_reason, 6), $cg__input_show = _client_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "a", input.a + ":" + input.b, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</em>`);
			_patch_render($scope1_id, "b0", ((_filled_guard($scope0_reason, 5) ? " ^e" : "") + (_filled_guard($scope0_reason, 6) ? " ^f" : "")).slice(1), $scope0_reason, 2);
			_scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 4), 1, 0, 0, ["b1"], $scope0_reason, 4);
	$fg__input_a && $cg__input_show && _patch_render($scope0_id, "b2", "e");
	$fg__input_b && $cg__input_show && _patch_render($scope0_id, "b3", "f");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_show__OR__input_b || $ui__input_a__OR__input_b) && input.a,
		f: _write_if($scope0_reason, 0) && ($ui__input_show__OR__input_a || $ui__input_a__OR__input_b) && input.b
	}) || ($fg__input_a && $ui__input_show__OR__input_b && _patch_write($scope0_id, "xe", input.a, !_server_guard($scope0_reason, 5)), $fg__input_b && $ui__input_show__OR__input_a && _patch_write($scope0_id, "xf", input.b, !_server_guard($scope0_reason, 6)));
});

// template.marko
_shells({
	a: "a !a3;b%b ;<!><!><button>+</button>",
	a2: [[
		["a5"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_outer = _unfilled_if($scope0_reason, 1), $wi__input_outer = _write_if($scope0_reason, 1), $fg__input_x = _filled_guard($scope0_reason, 2), $fg__input_show = _filled_guard($scope0_reason, 3), $cg__input_outer = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let count = 0;
	_if(() => {
		if (input.outer) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2534 | (_updates_from($scope0_reason, 0) << 3 | _updates_from($scope0_reason, 3) << 9 | _updates_from($scope0_reason, 2) << 13));
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			panel_default({
				a: count,
				b: input.x,
				show: input.show
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a0");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a2"], $scope0_reason, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a3");
	$fg__input_x && $cg__input_outer && _patch_render($scope0_id, "a0", "f");
	$fg__input_show && $cg__input_outer && _patch_render($scope0_id, "a1", "g");
	_patch_let($scope0_id, "a4", count);
	_scope($scope0_id, {
		f: $wi__input_outer && ($ui__input_outer || _unfilled_if($scope0_reason, 2)) && input.x,
		g: $wi__input_outer && ($ui__input_outer || _unfilled_if($scope0_reason, 3)) && input.show,
		h: count
	}) || ($fg__input_x && $ui__input_outer && _patch_write($scope0_id, "xf", input.x, !_server_guard($scope0_reason, 2)), $fg__input_show && $ui__input_outer && _patch_write($scope0_id, "xg", input.show, !_server_guard($scope0_reason, 3)));
}, 1);
