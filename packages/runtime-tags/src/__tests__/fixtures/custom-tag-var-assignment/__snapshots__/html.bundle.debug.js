// tags/counter.marko
var counter_default = _template("__tests__/tags/counter.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let x = 1;
	_html(`<button class=inc-child>${_text_mark($scope0_id, "#text/1", x)}</button>${_el_mark($scope0_id, "#button/0")}`);
	const $return = x;
	_script($scope0_id, "__tests__/tags/counter.marko/effect#1");
	_scope($scope0_id, {
		x,
		"#TagVariableChange": _resume_scoped((_new_x) => x = _new_x, "__tests__/tags/counter.marko/fn/$valueChange#0", $scope0_id) || void 0
	}, "__tests__/tags/counter.marko", 0, { x: "1:6" });
	return $return;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id();
	let count = counter_default({});
	_var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/count#0");
	_html(`<button class=inc-parent>${_text_mark($scope0_id, "#text/3", count)}</button>${_el_mark($scope0_id, "#button/2")}<button class=reset>reset</button>${_el_mark($scope0_id, "#button/4")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		count,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { count: "1:10" });
}, 1);
