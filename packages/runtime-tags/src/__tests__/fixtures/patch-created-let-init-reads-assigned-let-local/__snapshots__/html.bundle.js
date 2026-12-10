// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a5: "a5 !a0; D l D ;<span> </span><button> </button>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 1), $fg__input_a = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let x = 1;
			let y = x;
			const k = 2;
			_html(`<span>${_text_mark($scope1_id, "b", input.a, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</span>${_el_mark($scope1_id, "a")}<button>${_text_mark($scope1_id, "d", x + input.a)}</button>${_el_mark($scope1_id, "c")}`);
			_script($scope1_id, "a0");
			_script($scope1_id, "a1");
			$cg__input_a && _patch_render($scope1_id, "a2");
			!$cg__input_a && _patch_render($scope1_id, "a3", _filled_guard($scope0_reason, 1) && "^e");
			_patch_let($scope1_id, "a4", x);
			_scope($scope1_id, {
				e: _write_if($scope0_reason, 1) && x,
				g: y,
				h: k,
				_: _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a5"], $scope0_reason, 0);
	$fg__input_a && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a2", "e");
	_scope($scope0_id, { e: input.a }) || $fg__input_a && _patch_write($scope0_id, "xe", input.a, !_server_guard($scope0_reason, 1));
}, 1);
