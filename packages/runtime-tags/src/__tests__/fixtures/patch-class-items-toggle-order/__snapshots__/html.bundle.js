// template.marko
_shells({ a: "a; ;<span class=s>x</span>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_a__OR__input_b = _unfilled_if($scope0_reason, 0), $fg__input_a = _filled_guard($scope0_reason, 1), $fg__input_b = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<span${_attr_class_items("s", {
		a: input.a,
		b: input.b
	}, $scope0_id, "a", $scope0_reason, 0)}>x</span>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}`);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "a0", (($fg__input_a ? " d" : "") + ($fg__input_b ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_a__OR__input_b && input.a,
		e: _write_if($scope0_reason, 1) && $ui__input_a__OR__input_b && input.b
	}) || ($fg__input_a && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.a, !_server_guard($scope0_reason, 1)), $fg__input_b && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.b, !_server_guard($scope0_reason, 2)));
}, 1);
