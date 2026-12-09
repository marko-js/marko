// template.marko
const $Box_content__walks = "D l b";
const $Box_content__template = "<i> </i><button>flip</button>";
_shells({
	a: "a;b%;<!><!><!>",
	a4: `a4 !a>a1;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Box_content__walks)};${$Box_content__template}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_o = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const Box = { content: _content("a0", ({ o, a }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $fg__a = _filled_guard($scope2_reason, 1);
		const m = o + "!";
		const w = m + a;
		_html(`<i>${_text_mark($scope2_id, "a", w)}</i><button>flip</button>${_el_mark($scope2_id, "b")}`);
		_script($scope2_id, "a1");
		_filled_guard($scope2_reason, 0) && _patch_write($scope2_id, "wh", m, 1);
		_patch_render($scope2_id, "a2", $fg__a && "f");
		_scope($scope2_id, { f: a }) || $fg__a && _patch_write($scope2_id, "xf", a, 1);
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			Box.content({
				o: input.o,
				a: "A"
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a3");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a4"], $scope0_reason, 0);
	$fg__input_o && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a3", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.o }) || $fg__input_o && $ui__input_show && _patch_write($scope0_id, "xe", input.o, !_server_guard($scope0_reason, 1));
}, 1);
