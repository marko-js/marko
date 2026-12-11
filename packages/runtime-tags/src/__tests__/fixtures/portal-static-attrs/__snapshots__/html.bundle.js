// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_portal_class("html", "dark");
	_portal_attr("html", "data-theme", "dark");
	_portal_resume($scope0_id, "a0", 1);
	_portal_class("body", "a");
	_portal_style("body", "--x:10px");
	_portal_attr("body", "data-page", "home");
	_portal_resume($scope0_id, "a1", 1);
	_portal_class("body", "b");
	_portal_resume($scope0_id, "a2", 1);
	_html("<p>content</p></main>"), _trailers("</body></html>");
}, 1);
