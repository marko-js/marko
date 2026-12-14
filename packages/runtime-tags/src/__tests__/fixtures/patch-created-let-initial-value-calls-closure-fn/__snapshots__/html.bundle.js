// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a4: "a4 !;b%;<!><!><!>",
	a3: "a3 a9;D ;<p> </p>"
});
function $f(v) {
	return v;
}
_resume("a0", $f);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_w = _client_guard($scope0_reason, 3), $cg__input_inner = _client_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 0), $sg__input_w = _server_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 0), $fg__input_v = _filled_guard($scope0_reason, 1), $fg__input_inner = _filled_guard($scope0_reason, 2), $wi__input_w = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let $input_w__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_w__closures ||= /* @__PURE__ */ new Set();
			let x = input.v;
			const f = $f;
			_if(() => {
				if (input.inner) {
					const $scope2_id = _scope_id();
					let y = f(x);
					_html(`<p>${_text_mark($scope2_id, "a", y + input.w)}</p>`);
					_unfilled_if($scope0_reason, 3) && ($cg__input_w || $cg__input_show || $cg__input_inner) && _patch_subscribe($scope2_id, "a1");
					_patch_render($scope2_id, "a2", _filled_guard($scope0_reason, 3) && "^^g");
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_w__closures, _scope($scope2_id, {
						c: $wi__input_w && y,
						_: _scope_with_id($scope1_id)
					}), $cg__input_w && "a1");
					return 0;
				}
			}, $scope1_id, "a", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a3"], $scope0_reason, 2);
			_patch_write($scope1_id, "wc", f, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a5");
			$cg__input_inner && _patch_render($scope1_id, "a6");
			_filled_guard($scope0_reason, 1) && _patch_let($scope1_id, "a7", x);
			_scope($scope1_id, {
				b: _write_if($scope0_reason, 2) && x,
				c: f,
				_: _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a4"], $scope0_reason, 0);
	$fg__input_v && $cg__input_show && _patch_render($scope0_id, "a5", "e");
	$fg__input_inner && $cg__input_show && _patch_render($scope0_id, "a6", "f");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.v,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.inner,
		g: (!$sg__input_w || $ui__input_show || $input_w__closures) && input.w,
		j: $wi__input_w && $input_w__closures
	}) || ($fg__input_v && $ui__input_show && _patch_write($scope0_id, "xe", input.v, !_server_guard($scope0_reason, 1)), $fg__input_inner && $ui__input_show && _patch_write($scope0_id, "xf", input.inner, !_server_guard($scope0_reason, 2)), _filled_guard($scope0_reason, 3) && (!$sg__input_w || $ui__input_show || $input_w__closures) && _patch_write($scope0_id, "xg", input.w, !$sg__input_w) && ($cg__input_show || $cg__input_inner) && _patch_subscribers($scope0_id, "a8", "g"));
}, 1);
