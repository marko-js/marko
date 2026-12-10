// template.marko
_shells({ a: "a; D b ;<div><p>content</p><span>badge</span></div>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_on__OR__input_size = _unfilled_if($scope0_reason, 0), $fg__input_on = _filled_guard($scope0_reason, 4), $fg__input_size = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	_html(`<div${_attr_class(input.theme, $scope0_id, "a", $scope0_reason, 2)}><p${_attr_style(input.accent, $scope0_id, "b", $scope0_reason, 3)}>content</p>${_el_mark($scope0_id, "b", _write_guard($scope0_reason, 3))}<span${_attr_class([{
		base: true,
		compact: input.on
	}, input.size], $scope0_id, "c", $scope0_reason, 0)}${_attr_style([input.accent, { margin: 0 }], $scope0_id, "c", $scope0_reason, 3)}>badge</span>${_el_mark($scope0_id, "c", _write_guard($scope0_reason, 1))}</div>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 2))}`);
	(!_client_guard($scope0_reason, 4) || !_client_guard($scope0_reason, 5)) && _patch_render($scope0_id, "a0", (($fg__input_on ? " h" : "") + ($fg__input_size ? " i" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		h: _write_if($scope0_reason, 5) && $ui__input_on__OR__input_size && input.on,
		i: _write_if($scope0_reason, 4) && $ui__input_on__OR__input_size && input.size
	}) || ($fg__input_on && _unfilled_if($scope0_reason, 5) && _patch_write($scope0_id, "xh", input.on, !_server_guard($scope0_reason, 4)), $fg__input_size && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "xi", input.size, !_server_guard($scope0_reason, 5)));
}, 1);
