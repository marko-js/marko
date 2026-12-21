// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div></div>${_el_mark($scope0_id, "#div/0")}`);
	const $return = _resume_scoped(() => (html) => ((el) => el())(_el_read_error).innerHTML = html, "__tests__/tags/child.marko/fn/$_return#0", $scope0_id);
	_scope($scope0_id, {}, "__tests__/tags/child.marko", 0);
	return $return;
});

// tags/thing.marko
var thing_default = _template("__tests__/tags/thing.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", input.what, {}, 0, 0, _write_guard($scope0_reason, 0));
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/thing.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $what_content__subscribers = new Set();
	thing_default({ what: attrTag({ content: _content("__tests__/template.marko/content#1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		let setHtml = child_default({});
		_subscribe($what_content__subscribers, _scope($scope1_id, { setHtml }, "__tests__/template.marko", "3:4", { setHtml: "4:12" }));
		_debug_assert_hoist(setHtml);
	}, $scope0_id) }) });
	_script($scope0_id, "__tests__/template.marko/effect#0", 0);
	_scope($scope0_id, { "ClosureScopes:1": $what_content__subscribers }, "__tests__/template.marko", 0);
}, 1);
