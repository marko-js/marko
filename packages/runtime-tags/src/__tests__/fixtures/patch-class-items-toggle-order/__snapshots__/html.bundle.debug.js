// template.marko
const $template = "<span class=s>x</span>";
const $walks = " b";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko; ;<span class=s>x</span>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_a__OR__input_b = _unfilled_if($scope0_reason, 0), $fg__input_a = _filled_guard($scope0_reason, 1), $fg__input_b = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<span${_attr_class_items("s", {
		a: input.a,
		b: input.b
	}, $scope0_id, "#span/0", $scope0_reason, 0)}>x</span>${_el_mark($scope0_id, "#span/0", _write_guard($scope0_reason, 0))}`);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/template.marko_0_input_a#3_input_b#4/setup", (($fg__input_a ? " input_a" : "") + ($fg__input_b ? " input_b" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_a: _write_if($scope0_reason, 2) && $ui__input_a__OR__input_b && input.a,
		input_b: _write_if($scope0_reason, 1) && $ui__input_a__OR__input_b && input.b
	}, "__tests__/template.marko", 0, {
		input_a: ["input.a"],
		input_b: ["input.b"]
	}) || ($fg__input_a && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 1)), $fg__input_b && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 2)));
}, 1);
