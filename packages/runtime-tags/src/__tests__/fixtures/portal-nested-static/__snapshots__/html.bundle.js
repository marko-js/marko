// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_portal_body("body", () => {
		const $scope1_id = _scope_id();
		_html("<div class=outer>");
		_portal_body("head", () => {
			_scope_id();
			_html("<meta name=portal-meta content=1>");
		}, $scope1_id, "a");
		_html("<p>inner</p></div>");
	}, $scope0_id, "a");
	_html("</main>"), _trailers("</body></html>");
}, 1);
