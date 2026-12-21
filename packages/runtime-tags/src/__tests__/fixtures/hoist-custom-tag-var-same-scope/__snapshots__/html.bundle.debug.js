// tags/thing.marko
var thing_default = _template("__tests__/tags/thing.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_script($scope0_id, "__tests__/tags/thing.marko/effect/input_value#0", 0);
	_scope($scope0_id, { input_value: input.value }, "__tests__/tags/thing.marko", 0, { input_value: ["input.value"] });
});

// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div></div>${_el_mark($scope0_id, "#div/0")}`);
	const $return = _resume_scoped(() => (html) => ((el) => el())(_el_read_error).innerHTML = html, "__tests__/tags/child.marko/fn/$_return#0", $scope0_id);
	_scope($scope0_id, {}, "__tests__/tags/child.marko", 0);
	return $return;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $setHtml_getter = _hoist($scope0_id, "__tests__/template.marko/getter/setHtml#0");
	thing_default({ value: $setHtml_getter });
	let setHtml = child_default({});
	_scope($scope0_id, { setHtml }, "__tests__/template.marko", 0, { setHtml: "2:8" });
	_debug_assert_hoist(setHtml);
}, 1);
