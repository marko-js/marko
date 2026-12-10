// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a2: "a2 !a0; D ;<a> </a>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_items = _unfilled_if($scope0_reason, 0), $fg__input_link = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_html(`<a${_attrs(input.link, "a", $scope1_id, "a", 0, $scope0_reason, 1)}>${_text_mark($scope1_id, "b", item, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</a>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a0");
		_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a1");
		_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "a2", $scope0_reason, 0);
	$fg__input_link && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a1", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_items || _unfilled_if($scope0_reason, 1)) && input.link }) || $fg__input_link && $ui__input_items && _patch_write($scope0_id, "xe", input.link, !_server_guard($scope0_reason, 1));
}, 1);
