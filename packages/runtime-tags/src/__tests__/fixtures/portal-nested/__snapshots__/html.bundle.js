// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	_html("<div id=a></div>");
	_portal_body("#a", () => {
		const $scope1_id = _scope_id();
		_html("<span>one</span>");
		_portal_body("#a", () => {
			_scope_id();
			_html("<span>two</span>");
		}, $scope1_id, "a");
	});
	_portal_body("#a", () => {
		_scope_id();
		_html("<span>three</span>");
	});
}, 1);
