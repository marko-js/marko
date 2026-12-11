// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_portal_class("body", "modal-open");
		_portal_resume($scope1_id, "a1", 1);
		_portal_body("body", () => {
			_scope_id();
			_html("<div class=pb>early</div>");
		}, $scope1_id, "c");
		_await($scope1_id, "a", resolveAfter("done", 1), (v) => {
			_scope_id();
			_html(`<span>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_portal_class("body", "loading");
		_portal_resume($scope2_id, "a0", 1);
		_html("<span>loading</span>");
	}, void 0, "a2");
	_html("</main>"), _trailers("</body></html>");
}, 1);
