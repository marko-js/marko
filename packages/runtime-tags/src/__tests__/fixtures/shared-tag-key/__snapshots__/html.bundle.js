// tags/cell.marko
var cell_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("b1", ({ key }) => {
		const $scope1_id = _scope_id();
		let value = `${key}:`;
		const $return = value;
		_scope($scope1_id, { U: _resume_scoped(function(next) {
			value = next;
		}, "b0", $scope1_id) || void 0 });
		_resume_branch($scope1_id);
		return $return;
	}, { key: input.name });
	let value = _shared_return($shared);
	_shared_var($scope0_id, "d", $shared, "b2");
	_shared_scope($scope0_id, "c", $shared);
	_html(`<button${_attr_class(input.name)}>${_text_mark($scope0_id, "b", value)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b3");
	_scope($scope0_id, { h: value });
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let name = "a";
	cell_default({ name: "a" });
	cell_default({ name: "b" });
	const $childScope = _peek_scope_id();
	cell_default({ name });
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, { c: _existing_scope($childScope) });
}, 1);
