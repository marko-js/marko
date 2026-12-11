// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "#text/0", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_await($scope3_id, "#text/0", resolveAfter("inner", 1), (v) => {
				const $scope5_id = _scope_id();
				_portal_class("body", "dark");
				const $portal_mask = _portal_attr("body", "data-mode", v);
				_portal_resume($scope5_id, "__tests__/template.marko_5_#portal_resume#1/portal", 1, { "Portal:0": $portal_mask });
				_html(`<span class=inner>${_escape(v)}</span>`);
			}, 0);
		}, () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_portal_attr("body", "data-mode", "inner-ph");
			_portal_class("body", "inner-ph");
			_portal_resume($scope4_id, "__tests__/template.marko_4_#portal_resume#0/portal", 1);
			_html("<span>inner-ph</span>");
		}, void 0, "__tests__/template.marko_4*content");
		_await($scope1_id, "#text/1", resolveAfter("outer", 2), (v) => {
			const $scope6_id = _scope_id();
			_html(`<span class=outer>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_portal_attr("body", "data-mode", "outer-ph");
		_portal_class("body", "dark");
		_portal_resume($scope2_id, "__tests__/template.marko_2_#portal_resume#0/portal", 1);
		_html("<span>outer-ph</span>");
	}, void 0, "__tests__/template.marko_2*content");
	_html("</main>"), _trailers("</body></html>");
}, 1);
