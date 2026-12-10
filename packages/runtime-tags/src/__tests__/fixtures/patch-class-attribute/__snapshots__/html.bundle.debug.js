// template.marko
const $template = "<div><p>content</p><span>badge</span></div>";
const $walks = " D b l";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko; D b ;<div><p>content</p><span>badge</span></div>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_on__OR__input_size = _unfilled_if($scope0_reason, 0), $fg__input_on = _filled_guard($scope0_reason, 4), $fg__input_size = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	_html(`<div${_attr_class(input.theme, $scope0_id, "#div/0", $scope0_reason, 2)}><p${_attr_style(input.accent, $scope0_id, "#p/1", $scope0_reason, 3)}>content</p>${_el_mark($scope0_id, "#p/1", _write_guard($scope0_reason, 3))}<span${_attr_class([{
		base: true,
		compact: input.on
	}, input.size], $scope0_id, "#span/2", $scope0_reason, 0)}${_attr_style([input.accent, { margin: 0 }], $scope0_id, "#span/2", $scope0_reason, 3)}>badge</span>${_el_mark($scope0_id, "#span/2", _write_guard($scope0_reason, 1))}</div>${_el_mark($scope0_id, "#div/0", _write_guard($scope0_reason, 2))}`);
	(!_client_guard($scope0_reason, 4) || !_client_guard($scope0_reason, 5)) && _patch_render($scope0_id, "__tests__/template.marko_0_input_on#7_input_size#8/setup", (($fg__input_on ? " input_on" : "") + ($fg__input_size ? " input_size" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_on: _write_if($scope0_reason, 5) && $ui__input_on__OR__input_size && input.on,
		input_size: _write_if($scope0_reason, 4) && $ui__input_on__OR__input_size && input.size
	}, "__tests__/template.marko", 0, {
		input_on: ["input.on"],
		input_size: ["input.size"]
	}) || ($fg__input_on && _unfilled_if($scope0_reason, 5) && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 4)), $fg__input_size && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_size", input.size, !_server_guard($scope0_reason, 5)));
}, 1);
