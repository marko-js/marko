// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_script($scope0_id, "__tests__/tags/child.marko/effect/input#0", 0);
	_scope($scope0_id, { input }, "__tests__/tags/child.marko", 0, { input: 0 });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	child_default({ action: _resume_scoped(function() {
		(($el) => $el())(_el_read_error).classList.add("child1");
	}, "__tests__/template.marko/fn/$action#0", $scope0_id) });
	_html(`<div></div>${_el_mark($scope0_id, "#div/1")}`);
	child_default({ action: _resume_scoped(function() {
		(($el) => $el())(_el_read_error).classList.add("child2");
	}, "__tests__/template.marko/fn/$action2#1", $scope0_id) });
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
