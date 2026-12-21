// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button${_attrs(input, "#button/0", $scope0_id, "button")}>press</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect/input#0");
	_scope($scope0_id, {}, "__tests__/tags/child.marko", 0, { "EventAttributes:#button/0": ["...input", "1:12"] });
});

// template.marko
function show(getEl) {
	getEl().textContent = "pressed";
}
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div></div>${_el_mark($scope0_id, "#div/0")}`);
	child_default({ onClick: _resume_scoped(function() {
		show(_el_read_error);
	}, "__tests__/template.marko/fn/$onClick#0", $scope0_id) });
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
