// template.marko
const $AliasBox_content__walks = "b%b b";
const $AliasBox_content__template = "<!><!><button>flip</button>";
_shells({
	a: "a;b%;<!><!><!>",
	a1: `a1 !>a>a3;${/*@__PURE__*/ ((_w0) => `b/${_w0}&`)($AliasBox_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}`)($AliasBox_content__template)}`,
	a0: "a0 a7;D ;<b> </b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_o = _filled_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 1), $fg__input_a = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const on = true;
	const AliasBox = { content: _content("a2", ({ o, a }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $fg__a = _filled_guard($scope2_reason, 1);
		let obj = o;
		const m = obj.v ? obj.k : "x";
		const out = m + a;
		_if(() => {
			{
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "a", out)}</b>`);
				_scope($scope3_id, { _: _scope_with_id($scope2_id) });
				return 0;
			}
		}, $scope2_id, "a", 1, 0, 1, 0, 0, ["a0"], 0, 0);
		_html(`<button>flip</button>${_el_mark($scope2_id, "b")}`);
		_script($scope2_id, "a3");
		_filled_guard($scope2_reason, 0) && _patch_write($scope2_id, "wj", m, 1);
		!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "wg", on);
		_patch_render($scope2_id, "a4", $fg__a && "f");
		_scope($scope2_id, {
			f: a,
			j: _write_if($scope2_reason, 1) && m,
			_: $wi__input_show && _scope_with_id($scope0_id)
		}) || $fg__a && _patch_write($scope2_id, "xf", a, !_server_guard($scope2_reason, 1));
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 3) << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0, 0, $scope0_id);
			AliasBox.content({
				o: input.o,
				a: input.a
			});
			_patch_child_end($childScope, $scope0_id);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a5");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a6");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a1"], $scope0_reason, 1);
	$ui__input_show && _patch_write($scope0_id, "wg", on, 1);
	$fg__input_o && $cg__input_show && _patch_render($scope0_id, "a5", "e");
	$fg__input_a && $cg__input_show && _patch_render($scope0_id, "a6", "f");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.o,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.a,
		g: $ui__input_show && on
	}) || ($fg__input_o && $ui__input_show && _patch_write($scope0_id, "xe", input.o, !_server_guard($scope0_reason, 2)), $fg__input_a && $ui__input_show && _patch_write($scope0_id, "xf", input.a, !_server_guard($scope0_reason, 3)));
}, 1);
