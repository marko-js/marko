// template.marko
_shells({
	a: "a; b%;<div style=display:flex>x</div><!><!>",
	a0: "a0; D ;<p style=font-weight:bold;text-align:left> </p>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_rows = _write_guard($scope0_reason, 3), $ui__input_color__OR__input_opacity = _unfilled_if($scope0_reason, 0), $fg__input_color = _filled_guard($scope0_reason, 1), $fg__input_opacity = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<div${_attr_style_items("display:flex", {
		color: input.color,
		opacity: input.opacity
	}, $scope0_id, "a", $scope0_reason, 0)}>x</div>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}`);
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		_html(`<p${_attr_style_items("font-weight:bold;text-align:left", { width: row.width }, $scope1_id, "a", $scope0_reason, 3)}>${_text_mark($scope1_id, "b", row.label, $wg__input_rows, $scope0_reason, 3)}</p>${_el_mark($scope1_id, "a", $wg__input_rows)}`);
		_scope($scope1_id, {});
	}, 0, $scope0_id, "b", 1, 1, 1, 0, 0, "a0", $scope0_reason, 3);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "a1", (($fg__input_color ? " e" : "") + ($fg__input_opacity ? " f" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 2) && $ui__input_color__OR__input_opacity && input.color,
		f: _write_if($scope0_reason, 1) && $ui__input_color__OR__input_opacity && input.opacity
	}) || ($fg__input_color && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.color, !_server_guard($scope0_reason, 1)), $fg__input_opacity && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.opacity, !_server_guard($scope0_reason, 2)));
}, 1);
