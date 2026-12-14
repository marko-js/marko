// template.marko
_shells({
	a: "a !a2;D%b ;<main><!><button>+</button></main>",
	a1: "a1 a5;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	_write_guard($scope0_reason, 1);
	const $sg__input_title = _server_guard($scope0_reason, 1), $wi__input_title = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_title__closures;
	let count = 0;
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_title__closures ||= /* @__PURE__ */ new Set();
			_if(() => {}, $scope1_id, "a", 1, 1, 0, 0, 1);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a4", count);
	_scope($scope0_id, {
		f: (!$sg__input_title || _unfilled_if($scope0_reason, 0) || $input_title__closures) && input.title,
		g: count,
		h: $wi__input_title && $input_title__closures
	}) || _filled_guard($scope0_reason, 1) && (!$sg__input_title || _unfilled_if($scope0_reason, 0) || $input_title__closures) && _patch_write($scope0_id, "xf", input.title, !$sg__input_title) && _patch_subscribers($scope0_id, "a3", "f");
}, 1);
