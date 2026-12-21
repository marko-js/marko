// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const Let = { content: _content("__tests__/template.marko/content#3", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		let internal = 0;
		const $return = internal;
		_scope($scope1_id, { "#TagVariableChange": _resume_scoped((_new_internal) => internal = _new_internal, "__tests__/template.marko/fn/$valueChange#0", $scope1_id) || void 0 }, "__tests__/template.marko", "1:2");
		_resume_branch($scope1_id);
		return $return;
	}, $scope0_id) };
	const $childScope = _peek_scope_id();
	let a = Let.content({});
	_var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/a#1");
	let b = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/3", `${a},${b}`)}</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_scope($scope0_id, {
		a,
		b,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		a: "6:6",
		b: "7:6"
	});
}, 1);
