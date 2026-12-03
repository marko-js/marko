// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		let name = `${input.prefix}${row.name}`;
		_html(`<input${_attr_input_value($scope1_id, "#input/0", name, _resume_scoped((_new_name) => name = _new_name, "__tests__/template.marko_1/valueChange", $scope1_id))}>${_el_mark($scope1_id, "#input/0")}`);
		_script($scope1_id, "__tests__/template.marko_1");
		_scope($scope1_id, {
			row_name: _write_if($scope0_reason, 2) && row?.name,
			name,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "1:2", {
			row_name: ["row.name", "1:6"],
			name: "2:10",
			"ControlledHandler:#input/0": ["valueChange"]
		});
	}, "id", $scope0_id, "#text/0", _write_guard($scope0_reason, 0), _write_guard($scope0_reason, 1), 0, 0, 1);
	_write_if($scope0_reason, 1) && _scope($scope0_id, { input_prefix: input.prefix }, "__tests__/template.marko", 0, { input_prefix: ["input.prefix"] });
}, 1);
