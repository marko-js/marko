// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_tag__OR__input_v = _unfilled_if($scope0_reason, 0), $fg__input_tag = _filled_guard($scope0_reason, 1), $fg__input_v = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", input.tag, [{ title: input.v }], 1, 0, 1, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/template.marko_0_input_tag#3_input_v#4/setup", (($fg__input_tag ? " input_tag" : "") + ($fg__input_v ? " input_v" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_tag: _write_if($scope0_reason, 2) && $ui__input_tag__OR__input_v && input.tag,
		input_v: _write_if($scope0_reason, 1) && $ui__input_tag__OR__input_v && input.v
	}, "__tests__/template.marko", 0, {
		input_tag: ["input.tag"],
		input_v: ["input.v"]
	}) || ($fg__input_tag && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !_server_guard($scope0_reason, 1)), $fg__input_v && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_v", input.v, !_server_guard($scope0_reason, 2)));
}, 1);
