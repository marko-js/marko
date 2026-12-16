// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_portal_class("#footer", "extra");
	_await($scope0_id, "#text/0", resolveAfter("ready", 1), (v) => {
		const $scope1_id = _scope_id();
		_html(_escape(v));
	}, 0);
	_html("<div id=footer></div>");
}, 1);
