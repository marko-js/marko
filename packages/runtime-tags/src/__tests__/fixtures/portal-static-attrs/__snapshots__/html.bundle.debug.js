// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_portal_class("html", "dark");
	_portal_attr("html", "data-theme", "dark");
	_portal_resume($scope0_id, "__tests__/template.marko_0_#portal_resume#0/portal", 1);
	_portal_class("body", "a");
	_portal_style("body", "--x:10px");
	_portal_attr("body", "data-page", "home");
	_portal_resume($scope0_id, "__tests__/template.marko_0_#portal_resume#1/portal", 1);
	_portal_class("body", "b");
	_portal_resume($scope0_id, "__tests__/template.marko_0_#portal_resume#2/portal", 1);
	_html("<p>content</p></main>"), _trailers("</body></html>");
}, 1);
