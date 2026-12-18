// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let role = "admin";
	let roles = [
		"user",
		"admin",
		"guest"
	];
	_html("<form>");
	_for_of(roles, (value) => {
		const $scope1_id = _scope_id();
		_html(`<input${_attr_input_checkedValue($scope1_id, "a", role, 0, value)} type=radio name=untouched>${_el_mark($scope1_id, "a")}<input${_attr_input_checkedValue($scope1_id, "b", role, 0, value)} type=radio name=picked>${_el_mark($scope1_id, "b")}`);
		_scope($scope1_id, { d: value });
	}, 0, $scope0_id, "a", 1, 1, 1, "</form>");
	_html(`<button id=move>Move</button>${_el_mark($scope0_id, "b")}<button id=add>Add</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		d: role,
		e: roles
	});
}, 1);
