// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const Greeting = {
		footer: attrTag({}),
		content: _content("__tests__/template.marko/content#0", () => {
			const $scope1_id = _scope_id();
			_scope_reason();
			_html("<p>Hello</p>");
		}, $scope0_id)
	};
	Greeting.content({});
}, 1);
