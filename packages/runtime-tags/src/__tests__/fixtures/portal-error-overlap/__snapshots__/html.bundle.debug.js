// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body>`);
	_portal_class("body", "dup");
	_portal_resume($scope0_id, "__tests__/template.marko_0_#portal_resume#0/portal", 1);
	_portal_class("body", "dup");
	_portal_resume($scope0_id, "__tests__/template.marko_0_#portal_resume#1/portal", 1);
	_trailers("</body></html>");
}, 1);
