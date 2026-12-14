// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<div id=embed-root>");
	_portal_class("body", "embed-open");
	_portal_attr("body", "data-embed", "1");
	_portal_style_item("body", "--embed", "1");
	_portal_resume($scope0_id, "a0", 1);
	_portal_body("body", () => {
		_scope_id();
		_html("<div class=embed-modal>Modal</div>");
	}, $scope0_id, "b");
	_html("<p>Embed content</p></div>");
});
