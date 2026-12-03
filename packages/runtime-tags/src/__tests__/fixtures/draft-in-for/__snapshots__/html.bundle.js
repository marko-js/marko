// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		let name = `${input.prefix}${row.name}`;
		_html(`<input${_attr_input_value($scope1_id, "a", name, _resume_scoped((_new_name) => name = _new_name, "a0", $scope1_id))}>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a1");
		_scope($scope1_id, {
			d: _write_if($scope0_reason, 2) && row?.name,
			f: name,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
		});
	}, "id", $scope0_id, "a", _write_guard($scope0_reason, 0), _write_guard($scope0_reason, 1), 0, 0, 1);
	_write_if($scope0_reason, 1) && _scope($scope0_id, { e: input.prefix });
}, 1);
