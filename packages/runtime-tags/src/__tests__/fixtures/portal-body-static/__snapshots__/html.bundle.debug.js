// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_portal_class("body", "has-banner");
	_portal_body("body", () => {
		const $scope1_id = _scope_id();
		_html("<div class=banner>Hello</div>");
	});
	_html("<p>content</p></main><footer>end</footer>"), _trailers("</body></html>");
}, 1);
