// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<div id=a></div>");
	_portal_class("#a", "foo bar");
	_portal_style_item("#a", "--a", "func(a;b)");
	_portal_style_item("#a", "--b", "'a;b'");
	_portal_style_item("#a", "color", "red");
}, 1);
