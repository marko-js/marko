// child.marko
var child_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_await($scope0_id, "a", Promise.resolve(), () => {
		_scope_id();
		_html("done");
	}, 0);
});

// template.marko
var template_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_shared("b0", () => {
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "a", [child_default].at(0), {}, 0, 0, 0);
		_scope($scope1_id, {});
	}, $scope0_id, "a");
}, 1);
