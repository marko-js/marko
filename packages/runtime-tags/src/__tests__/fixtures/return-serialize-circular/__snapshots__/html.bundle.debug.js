// tags/setter.marko
var setter_default = _template("__tests__/tags/setter.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const setter = _resume_scoped(function() {
		input.valueChange(1);
	}, "__tests__/tags/setter.marko/fn/$setter#0", $scope0_id);
	const $return = (input.value, setter);
	_scope($scope0_id, {
		input_valueChange: input.valueChange,
		input_value: _write_if($scope0_reason, 0) && input.value,
		setter: _write_if($scope0_reason, 1) && setter
	}, "__tests__/tags/setter.marko", 0, {
		input_valueChange: ["input.valueChange"],
		input_value: ["input.value"],
		setter: "1:8"
	});
	return $return;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_set_scope_reason(8);
	const $childScope = _peek_scope_id();
	let setCount = setter_default({
		value: count,
		valueChange: _resume_scoped((_new_count) => count = _new_count, "__tests__/template.marko/fn/$valueChange#0", $scope0_id)
	});
	_var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/setCount#1");
	_html(`<div>${_text_mark($scope0_id, "#text/2", count)}</div>`);
	_script($scope0_id, "__tests__/template.marko/effect/setCount#2");
	_scope($scope0_id, {
		setCount,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { setCount: "2:9" });
}, 1);
