// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<html><head><title>Portal</title>${_flush_head()}</head><body><button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_portal_class("body", "ready");
	_portal_body("body", () => {
		_scope_id();
		_html("<span>Static</span>");
	});
	_trailers("</body></html>");
	_script($scope0_id, "a0");
	_scope($scope0_id, { e: count });
}, 1);
