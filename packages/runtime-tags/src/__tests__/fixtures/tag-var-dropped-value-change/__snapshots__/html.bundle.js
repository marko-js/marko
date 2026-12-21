// tags/counter.marko
var counter_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	return input.value;
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	counter_default({});
	_dynamic_tag($scope0_id, "c", input.tag, {}, 0, 0, _write_guard($scope0_reason, 0));
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
}, 1);
