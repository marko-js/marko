// tags/child.marko
function refOf(input) {
	return input.getRef();
}
var child_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const ref = refOf(input);
	_html(`<button>press</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { d: ref });
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const el = _el($scope0_id, "a1");
	_html(`<div></div>${_el_mark($scope0_id, "a")}`);
	child_default({ getRef: _resume_scoped(function() {
		return el;
	}, "a0", $scope0_id) });
	_scope($scope0_id, {});
}, 1);
