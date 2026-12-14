// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<div id=embed-root>");
	_portal_class("body", "embed-open");
	_portal_attr("body", "data-embed", "1");
	_portal_style_item("body", "--embed", "1");
	_portal_resume($scope0_id, "__tests__/template.marko_0_#portal_resume#0/portal", 1);
	_portal_body("body", () => {
		const $scope1_id = _scope_id();
		_html("<div class=embed-modal>Modal</div>");
	}, $scope0_id, "#portal/1");
	_html("<p>Embed content</p></div>");
});
