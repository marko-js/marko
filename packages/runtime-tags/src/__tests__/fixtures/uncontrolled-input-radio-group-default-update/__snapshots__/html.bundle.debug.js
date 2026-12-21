// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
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
		_html(`<input${_attr_input_checkedValue($scope1_id, "#input/0", role, 0, value)} type=radio name=untouched>${_el_mark($scope1_id, "#input/0")}<input${_attr_input_checkedValue($scope1_id, "#input/1", role, 0, value)} type=radio name=picked>${_el_mark($scope1_id, "#input/1")}`);
		_scope($scope1_id, { value }, "__tests__/template.marko", "4:4", { value: "4:8" });
	}, 0, $scope0_id, "#form/0", 1, 1, 1, "</form>");
	_html(`<button id=move>Move</button>${_el_mark($scope0_id, "#button/1")}<button id=add>Add</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		role,
		roles
	}, "__tests__/template.marko", 0, {
		role: "1:6",
		roles: "2:6"
	});
}, 1);
