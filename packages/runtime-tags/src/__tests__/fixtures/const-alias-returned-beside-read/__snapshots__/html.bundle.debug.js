// tags/field.marko
var field_default = _template("__tests__/tags/field.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<b>${_text_mark($scope0_id, "#text/0", input.value, _write_guard($scope0_reason, 0))}</b>`);
	const $return = input.value;
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/field.marko", 0);
	return $return;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	let current = field_default({ value: count });
	_var($scope0_id, "#scopeOffset/2", $childScope, "__tests__/template.marko/var/current#0");
	_html(`<p>${_text_mark($scope0_id, "#text/3", current)}</p>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		count,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
