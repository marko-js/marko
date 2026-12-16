// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	_shared("a0", () => {
		_scope_id();
		return 1;
	});
	_html("<p>static</p>");
}, 1);
