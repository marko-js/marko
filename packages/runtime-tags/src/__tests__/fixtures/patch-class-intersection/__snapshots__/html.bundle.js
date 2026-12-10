// template.marko
_shells({
	a: "a !a2;D b b%;<main><button>+</button><span>parity</span><!></main>",
	a1: "a1; ;<em>note</em>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_tone = _filled_guard($scope0_reason, 0), $cg__input_tone = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<main><button${_attr_class([
		"btn",
		input.tone,
		0
	])}>+</button>${_el_mark($scope0_id, "a")}<span class=even>parity</span>${_el_mark($scope0_id, "b")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<em${_attr_class(input.tone, $scope1_id, "a", $scope0_reason, 0)}>note</em>${_el_mark($scope1_id, "a", _write_guard($scope0_reason, 0))}`);
			$cg__input_tone && _patch_render($scope1_id, "a0");
			_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a1"], $scope0_reason, 1);
	_html("</main>");
	_script($scope0_id, "a2");
	$fg__input_tone && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a0", "f");
	!$cg__input_tone && _patch_render($scope0_id, "a3", $fg__input_tone && "f");
	_patch_let($scope0_id, "a4", count);
	_scope($scope0_id, {
		f: input.tone,
		h: count
	}) || $fg__input_tone && _patch_write($scope0_id, "xf", input.tone, !_server_guard($scope0_reason, 0));
}, 1);
