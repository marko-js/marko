// tags/cell.marko
var cell_default = _template("__tests__/tags/cell.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("__tests__/tags/cell.marko_0_#shared#2/shared", ({ key }) => {
		const $scope1_id = _scope_id();
		let value = `${key}:`;
		const $return = value;
		_scope($scope1_id, { "#TagVariableChange": _resume_scoped(function(next) {
			value = next;
		}, "__tests__/tags/cell.marko_1/valueChange", $scope1_id) || void 0 }, "__tests__/tags/cell.marko", "1:2");
		_resume_branch($scope1_id);
		return $return;
	}, { key: input.name });
	let value = _shared_return($shared);
	_shared_var($scope0_id, "#scopeOffset/3", $shared, "__tests__/tags/cell.marko_0_value#7/var");
	_shared_scope($scope0_id, "#shared/2", $shared);
	_html(`<button${_attr_class(input.name)}>${_text_mark($scope0_id, "#text/1", value)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/cell.marko_0");
	_scope($scope0_id, { value }, "__tests__/tags/cell.marko", 0, { value: "1:9" });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let name = "a";
	cell_default({ name: "a" });
	cell_default({ name: "b" });
	const $childScope = _peek_scope_id();
	cell_default({ name });
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { "#childScope/2": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
