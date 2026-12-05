// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<a href=/next>${_text_mark($scope0_id, "#text/1", input.pending ? "going" : "idle", _write_guard($scope0_reason, 0))}</a>${_el_mark($scope0_id, "#a/0")}`);
	_script($scope0_id, "__tests__/tags/child.marko_0_input_go#4");
	_scope($scope0_id, { input_go: input.go }, "__tests__/tags/child.marko", 0, { input_go: ["input.go"] });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let [go, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#1/action");
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	child_default({
		go,
		pending
	});
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
