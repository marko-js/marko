// template.marko
_shells({
	a: "a;D%b%;<main><!><!></main>",
	a2: "a2,",
	a3: "a3;D ;<p> </p>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<main>");
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_script($scope1_id, "a0", 0, _filled_guard($scope0_reason, 1));
		$cg__input_title && _patch_render($scope1_id, "a1");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "a2", $scope0_reason, 0);
	_for_of(input.items2, (item) => {
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.title, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
		$cg__input_title && _patch_render($scope2_id, "a4");
		_scope($scope2_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
	}, 0, $scope0_id, "b", 1, 1, 1, 0, 0, "a3", $scope0_reason, 2);
	_html("</main>");
	$fg__input_title && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a1", "f");
	$fg__input_title && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "a4", "f");
	_scope($scope0_id, { f: input.title }) || $fg__input_title && _patch_write($scope0_id, "xf", input.title, !_server_guard($scope0_reason, 1));
}, 1);
