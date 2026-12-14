// template.marko
_shells({
	a: "a;E l%;<main><h1> </h1><!></main>",
	a2: "a2 !a0; D ;<span> </span>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<main><h1>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<span>${_text_mark($scope1_id, "b", input.label, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</span>${_el_mark($scope1_id, "a")}`);
			_script($scope1_id, "a0");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a2"], $scope0_reason, 1);
	_html("</main>");
	$fg__input_label && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a1", "g");
	_scope($scope0_id, { g: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.label }) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 2));
}, 1);
