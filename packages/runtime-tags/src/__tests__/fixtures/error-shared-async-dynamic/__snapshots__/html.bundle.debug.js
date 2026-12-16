// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_await($scope0_id, "#text/0", Promise.resolve(), () => {
		const $scope1_id = _scope_id();
		_html("done");
	}, 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("__tests__/template.marko_0_#shared#0/shared", () => {
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "#text/0", [child_default].at(0), {}, 0, 0, 0);
		_scope($scope1_id, {}, "__tests__/template.marko", "2:2");
	}, $scope0_id, "#shared/0");
}, 1);
