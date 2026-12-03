// tags/label.marko
var label_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<output></output>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { d: input.get });
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const { title } = input.v;
	const $childScope = _peek_scope_id();
	label_default({ get: _resume_scoped(function() {
		return title;
	}, "a0", $scope0_id) });
	_scope($scope0_id, {
		f: title,
		a: _write_if($scope0_reason, 0) && _existing_scope($childScope)
	});
}, 1);
