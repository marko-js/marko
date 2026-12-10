// template.marko
const $Box_content__walks = "D lD l b";
const $Box_content__template = "<b> </b><i> </i><button>flip</button>";
_shells({
	a: "a;b%;<!><!><!>",
	a7: `a7 !a>a1;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Box_content__walks)};${$Box_content__template}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_o = _filled_guard($scope0_reason, 2), $fg__input_b = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const Box = { content: _content("a0", ({ o, a, b }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $fg__a = _filled_guard($scope2_reason, 1), $fg__b = _filled_guard($scope2_reason, 2);
		let obj = o;
		const m = obj + "!";
		const w = m + a;
		const Y = m + obj;
		_html(`<b>${_text_mark($scope2_id, "a", Y + b)}</b><i>${_text_mark($scope2_id, "b", w)}</i><button>flip</button>${_el_mark($scope2_id, "c")}`);
		_script($scope2_id, "a1");
		_patch_render($scope2_id, "a2", $fg__a && "g");
		!_client_guard($scope2_reason, 2) && _patch_render($scope2_id, "a3", $fg__b && "h");
		_filled_guard($scope2_reason, 0) && _patch_let($scope2_id, "a4", obj);
		_scope($scope2_id, {
			g: a,
			h: b,
			n: _write_if($scope2_reason, 2) && Y
		}) || ($fg__a && _patch_write($scope2_id, "xg", a, 1), $fg__b && _patch_write($scope2_id, "xh", b, !_server_guard($scope2_reason, 2)));
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 3) << 5);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			Box.content({
				o: input.o,
				a: "A",
				b: input.b
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a5");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a6");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a7"], $scope0_reason, 1);
	$fg__input_o && $cg__input_show && _patch_render($scope0_id, "a5", "e");
	$fg__input_b && $cg__input_show && _patch_render($scope0_id, "a6", "f");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.o,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.b
	}) || ($fg__input_o && $ui__input_show && _patch_write($scope0_id, "xe", input.o, !_server_guard($scope0_reason, 2)), $fg__input_b && $ui__input_show && _patch_write($scope0_id, "xf", input.b, !_server_guard($scope0_reason, 3)));
}, 1);
