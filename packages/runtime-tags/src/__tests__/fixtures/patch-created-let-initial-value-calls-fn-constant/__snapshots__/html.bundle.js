// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a3: "a3 !;D ;<p> </p>"
});
function $f(v) {
	return v;
}
_resume("a0", $f);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_w = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let x = "a";
			const f = $f;
			let y = f(x);
			_html(`<p>${_text_mark($scope1_id, "a", y + input.w)}</p>`);
			_patch_write($scope1_id, "wc", f, 1);
			_patch_render($scope1_id, "a1", _filled_guard($scope0_reason, 1) && "^e");
			_patch_let($scope1_id, "a2", y);
			_scope($scope1_id, {
				c: f,
				e: _write_if($scope0_reason, 1) && y,
				_: _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a3"], $scope0_reason, 0);
	$fg__input_w && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a4", "e");
	_scope($scope0_id, { e: input.w }) || $fg__input_w && _patch_write($scope0_id, "xe", input.w, !_server_guard($scope0_reason, 1));
}, 1);
