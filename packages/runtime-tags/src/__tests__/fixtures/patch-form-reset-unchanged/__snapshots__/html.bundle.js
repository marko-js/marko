// template.marko
_shells({ a: "a,<form method=POST action=/search><input name=q></form>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	_html("<form method=POST action=/search><input name=q></form>");
}, 1);
