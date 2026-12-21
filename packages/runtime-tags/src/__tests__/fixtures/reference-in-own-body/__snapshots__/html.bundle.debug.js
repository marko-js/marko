// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const Tag = { content: _content("__tests__/template.marko/content#0", (input) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_dynamic_tag($scope1_id, "#text/0", input.content, {}, 0, 0, 0);
		const $return = "A";
		return $return;
	}, $scope0_id) };
	let name = Tag.content({ content: _content("__tests__/template.marko/content#1", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_script($scope2_id, "__tests__/template.marko/effect/name#2", 0);
		_scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2");
	}, $scope0_id) });
	_scope($scope0_id, { name }, "__tests__/template.marko", 0, { name: "6:6" });
}, 1);
