// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 0, 0, _write_guard($scope0_reason, 0));
	_html(`<div></div>${_el_mark($scope0_id, "#div/1")}`);
	const $return = _resume_scoped((html) => ((el) => el())(_el_read_error).innerHTML = html, "__tests__/tags/child.marko/fn/$_return#0", $scope0_id);
	_scope($scope0_id, {}, "__tests__/tags/child.marko", 0);
	return $return;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $setHtml__closures = new Set();
	const $Child_scope = _peek_scope_id();
	let setHtml = _dynamic_tag($scope0_id, "#text/0", 1 && child_default, {}, _content("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_script($scope1_id, "__tests__/template.marko/effect/setHtml#2", 0);
		_subscribe($setHtml__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4"), "__tests__/template.marko/subscribe/setHtml#3", 0);
		_resume_branch($scope1_id);
	}, $scope0_id), 0, 1, 1);
	_var($scope0_id, "#scopeOffset/1", $Child_scope, "__tests__/template.marko/var/setHtml#0");
	_scope($scope0_id, {
		setHtml,
		"ClosureScopes:setHtml/3": $setHtml__closures
	}, "__tests__/template.marko", 0, { setHtml: "3:16" });
}, 1);
