// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_portal_class("#footer", "extra");
	_await($scope0_id, "a", resolveAfter("ready", 1), (v) => {
		_scope_id();
		_html(_escape(v));
	}, 0);
	_html("<div id=footer></div>");
}, 1);
