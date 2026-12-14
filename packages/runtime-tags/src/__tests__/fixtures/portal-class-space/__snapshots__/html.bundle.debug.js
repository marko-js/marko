// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<div id=a></div>");
	_portal_class("#a", "foo bar");
	_portal_style("#a", "--a:func(a;b);--b:'a;b';color:red");
}, 1);
