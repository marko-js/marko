// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_await($scope3_id, "a", resolveAfter("inner", 1), (v) => {
				const $scope5_id = _scope_id();
				_portal_class("body", "dark");
				const $portal_mask = _portal_attr("body", "data-mode", v);
				_portal_resume($scope5_id, "a2", 1, { "S0": $portal_mask });
				_html(`<span class=inner>${_escape(v)}</span>`);
			}, 0);
		}, () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_portal_attr("body", "data-mode", "inner-ph");
			_portal_class("body", "inner-ph");
			_portal_resume($scope4_id, "a1", 1);
			_html("<span>inner-ph</span>");
		}, void 0, "a3");
		_await($scope1_id, "b", resolveAfter("outer", 2), (v) => {
			_scope_id();
			_html(`<span class=outer>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_portal_attr("body", "data-mode", "outer-ph");
		_portal_class("body", "dark");
		_portal_resume($scope2_id, "a0", 1);
		_html("<span>outer-ph</span>");
	}, void 0, "a4");
	_html("</main>"), _trailers("</body></html>");
}, 1);
