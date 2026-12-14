// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a5: "a5 !;D lD ;<p> </p><span> </span>"
});
function $f(v) {
	return v;
}
_resume("a0", $f);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_v = _client_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_v = _filled_guard($scope0_reason, 1), $fg__input_w = _filled_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let x = input.v;
			const f = $f;
			let y = f(x);
			_html(`<p>${_text_mark($scope1_id, "a", y + input.w)}</p><span>${_text_mark($scope1_id, "b", f(x), 1, $cg__input_v << 1, 0)}</span>`);
			_patch_write($scope1_id, "wd", f, 1);
			$cg__input_v && _patch_render($scope1_id, "a1");
			$cg__input_v && _patch_render($scope1_id, "a2");
			_patch_render($scope1_id, "a3", _filled_guard($scope0_reason, 2) && "^f");
			_filled_guard($scope0_reason, 1) && _patch_let($scope1_id, "a4", y);
			_scope($scope1_id, {
				d: f,
				f: _write_if($scope0_reason, 2) && y,
				_: _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a5"], $scope0_reason, 0);
	$fg__input_v && $cg__input_show && _patch_render($scope0_id, "a1", "e");
	$fg__input_w && $cg__input_show && _patch_render($scope0_id, "a6", "f");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.v,
		f: input.w
	}) || ($fg__input_v && $ui__input_show && _patch_write($scope0_id, "xe", input.v, !_server_guard($scope0_reason, 1)), $fg__input_w && _patch_write($scope0_id, "xf", input.w, !_server_guard($scope0_reason, 2)));
}, 1);
