// template.marko
const $template = "<form method=POST action=/search><input name=q></form>";
const $walks = "b";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko,<form method=POST action=/search><input name=q></form>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<form method=POST action=/search><input name=q></form>");
}, 1);
