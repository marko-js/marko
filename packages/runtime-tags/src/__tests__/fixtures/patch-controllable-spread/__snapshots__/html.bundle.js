// template.marko
_shells({ a: "a !a1 a2; bD ;<input><p> </p>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let value = "a";
	_html(`<input${_attr_input_value($scope0_id, "a", value, _resume_scoped(function(v) {
		value = v;
	}, "a0", $scope0_id), 3, 0, 0)}${_attrs_partial(input.attrs, {
		value: 1,
		valueChange: 1
	}, "a", $scope0_id, "input", 0, $scope0_reason, 0)}>${_el_mark($scope0_id, "a")}<p>${_text_mark($scope0_id, "b", value, 1, 0, 0)}</p>`);
	_script($scope0_id, "a1");
	_script($scope0_id, "a2");
	_scope($scope0_id, {});
}, 1);
