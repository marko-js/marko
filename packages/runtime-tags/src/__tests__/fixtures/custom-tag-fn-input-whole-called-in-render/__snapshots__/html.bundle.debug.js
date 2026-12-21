// tags/child.marko
function refOf(input) {
	return input.getRef();
}
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const ref = refOf(input);
	_html(`<button>press</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect#0");
	_scope($scope0_id, { ref }, "__tests__/tags/child.marko", 0, { ref: "4:8" });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const el = _el($scope0_id, "__tests__/template.marko/getter/el#0");
	_html(`<div></div>${_el_mark($scope0_id, "#div/0")}`);
	child_default({ getRef: _resume_scoped(function() {
		return el;
	}, "__tests__/template.marko/fn/$getRef#1", $scope0_id) });
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
