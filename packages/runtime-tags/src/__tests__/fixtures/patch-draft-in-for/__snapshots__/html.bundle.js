// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a4: "a4 !a1; ;<input>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_prefix = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id(), $fg__input_rows = _filled_guard($scope0_reason, 1);
		$fg__input_rows && _unfilled_if($scope0_reason, 2) && _patch_write($scope1_id, "xd", row?.name, !_server_guard($scope0_reason, 1));
		let name = `${input.prefix}${row.name}`;
		_html(`<input${_attr_input_value($scope1_id, "a", name, _resume_scoped((_new_name) => name = _new_name, "a0", $scope1_id))}>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a1");
		_patch_render($scope1_id, "a2", ((_filled_guard($scope0_reason, 2) ? " >e" : "") + ($fg__input_rows ? " d" : "")).slice(1), $scope0_reason, 0);
		_patch_let($scope1_id, "a3", name, 1, $scope0_reason, 0);
		_scope($scope1_id, {
			d: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 0) && row?.name,
			f: name,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a4", $scope0_reason, 1);
	$fg__input_prefix && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a5", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 0) && input.prefix }) || $fg__input_prefix && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.prefix, !_server_guard($scope0_reason, 2));
}, 1);
