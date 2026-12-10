// template.marko
const $template = "<div style=display:flex>x</div><!><!>";
const $walks = " b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko; b%;<div style=display:flex>x</div><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell; D ;<p style=font-weight:bold;text-align:left> </p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_rows = _write_guard($scope0_reason, 3), $ui__input_color__OR__input_opacity = _unfilled_if($scope0_reason, 0), $fg__input_color = _filled_guard($scope0_reason, 1), $fg__input_opacity = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<div${_attr_style_items("display:flex", {
		color: input.color,
		opacity: input.opacity
	}, $scope0_id, "#div/0", $scope0_reason, 0)}>x</div>${_el_mark($scope0_id, "#div/0", _write_guard($scope0_reason, 0))}`);
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		_html(`<p${_attr_style_items("font-weight:bold;text-align:left", { width: row.width }, $scope1_id, "#p/0", $scope0_reason, 3)}>${_text_mark($scope1_id, "#text/1", row.label, $wg__input_rows, $scope0_reason, 3)}</p>${_el_mark($scope1_id, "#p/0", $wg__input_rows)}`);
		_scope($scope1_id, {}, "__tests__/template.marko", "2:2");
	}, 0, $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", $scope0_reason, 3);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/template.marko_0_input_color#4_input_opacity#5/setup", (($fg__input_color ? " input_color" : "") + ($fg__input_opacity ? " input_opacity" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_color: _write_if($scope0_reason, 2) && $ui__input_color__OR__input_opacity && input.color,
		input_opacity: _write_if($scope0_reason, 1) && $ui__input_color__OR__input_opacity && input.opacity
	}, "__tests__/template.marko", 0, {
		input_color: ["input.color"],
		input_opacity: ["input.opacity"]
	}) || ($fg__input_color && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_color", input.color, !_server_guard($scope0_reason, 1)), $fg__input_opacity && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_opacity", input.opacity, !_server_guard($scope0_reason, 2)));
}, 1);
