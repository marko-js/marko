// tags/field.marko
var field_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<b>${_text_mark($scope0_id, "a", input.value, _write_guard($scope0_reason, 0))}</b>`);
	const $return = input.value;
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
	return $return;
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>+</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	let current = field_default({ value: count });
	_var($scope0_id, "c", $childScope, "a0");
	_html(`<p>${_text_mark($scope0_id, "d", current)}</p>`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		e: count,
		b: _existing_scope($childScope)
	});
}, 1);
