// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<div id=a></div>");
	_portal_body("#a", () => {
		const $scope1_id = _scope_id();
		_html("<span>one</span>");
		_portal_body("#a", () => {
			const $scope2_id = _scope_id();
			_html("<span>two</span>");
		}, $scope1_id, "#portal/0");
	});
	_portal_body("#a", () => {
		const $scope3_id = _scope_id();
		_html("<span>three</span>");
	});
}, 1);
