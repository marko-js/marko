// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", resolveAfter("Loaded", 1), (v) => {
			const $scope5_id = _scope_id();
			_portal_class("body", "is-loaded");
			_portal_attr("body", "data-status", "ready");
			_portal_style_item("body", "--phase", "1");
			_portal_resume($scope5_id, "a2", 1);
			_portal_body("body", () => {
				_scope_id();
				_html(`<div class=loaded-banner>${_escape(v)}</div>`);
			}, $scope5_id, "c");
			_html(`<span>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_portal_class("body", "is-loading");
		_portal_attr("body", "data-status", "loading");
		_portal_style_item("body", "--phase", "0");
		_portal_resume($scope2_id, "a0", 1);
		_portal_body("body", () => {
			const $scope3_id = _scope_id();
			_html("<div class=loading-banner>Loading...</div>");
			_portal_attr("body", "data-nested", "pending");
			_portal_resume($scope3_id, "a1", 1);
			_portal_body("body", () => {
				_scope_id();
				_html("<em>please wait</em>");
			}, $scope3_id, "b");
		}, $scope2_id, "b");
		_html("<span>placeholder</span>");
	}, void 0, "a3");
	_html("</main>"), _trailers("</body></html>");
}, 1);
