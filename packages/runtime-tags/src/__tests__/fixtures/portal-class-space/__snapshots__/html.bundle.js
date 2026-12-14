// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	_html("<div id=a></div>");
	_portal_class("#a", "foo bar");
	_portal_style_item("#a", "--a", "func(a;b)");
	_portal_style_item("#a", "--b", "'a;b'");
	_portal_style_item("#a", "color", "red");
}, 1);
