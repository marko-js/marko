// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_portal_class("html", "dark");
	_portal_attr("html", "data-theme", "dark");
	_portal_class("body", "a");
	_portal_style_item("body", "--x", "10px");
	_portal_attr("body", "data-page", "home");
	_portal_class("body", "b");
	_html("<p>content</p></main>"), _trailers("</body></html>");
}, 1);
