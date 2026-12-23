// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>+</button>${_el_mark($scope0_id, "a")}`);
	const Field = { content: _content("a2", ({ value }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", value)}</b>`);
		const $return = value;
		_scope($scope1_id, {});
		return $return;
	}, $scope0_id) };
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	let current = Field.content({ value: count });
	_var($scope0_id, "c", $childScope, "a0");
	_html(`<p>${_text_mark($scope0_id, "d", current)}</p>`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		e: count,
		b: _existing_scope($childScope)
	});
}, 1);
