// template.marko
_shells({ a: "a; D ;<div> </div>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<div>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</div>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a0", 1, $fg__input_label);
	_scope($scope0_id, { e: input.label }) || $fg__input_label && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 0));
}, 1);
