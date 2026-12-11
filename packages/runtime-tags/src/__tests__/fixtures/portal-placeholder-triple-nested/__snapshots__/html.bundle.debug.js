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
			_try($scope3_id, "#text/0", () => {
				_scope_reason();
				const $scope5_id = _scope_id();
				_await($scope5_id, "#text/0", resolveAfter("done", 1), (v) => {
					const $scope7_id = _scope_id();
					const $portal_mask = _portal_attr("body", "data-mode", v);
					_portal_resume($scope7_id, "__tests__/template.marko_7_#portal_resume#1/portal", $portal_mask, { "Portal:0": $portal_mask });
					_html(`<span class=t3>${_escape(v)}</span>`);
				}, 0);
			}, () => {
				_scope_reason();
				const $scope6_id = _scope_id();
				_portal_attr("body", "data-mode", "t3");
				_portal_class("body", "t3");
				_portal_resume($scope6_id, "__tests__/template.marko_6_#portal_resume#0/portal", 1);
				_html("<span>t3-ph</span>");
			}, void 0, "__tests__/template.marko_6*content");
			_await($scope3_id, "#text/1", resolveAfter("m2", 2), (v) => {
				const $scope8_id = _scope_id();
				_html(`<span class=t2>${_escape(v)}</span>`);
			}, 0);
		}, () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_portal_attr("body", "data-mode", "t2");
			_portal_class("body", "t2");
			_portal_resume($scope4_id, "__tests__/template.marko_4_#portal_resume#0/portal", 1);
			_html("<span>t2-ph</span>");
		}, void 0, "__tests__/template.marko_4*content");
		_await($scope1_id, "#text/1", resolveAfter("m1", 3), (v) => {
			const $scope9_id = _scope_id();
			_html(`<span class=t1>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_portal_attr("body", "data-mode", "t1");
		_portal_class("body", "t1");
		_portal_resume($scope2_id, "__tests__/template.marko_2_#portal_resume#0/portal", 1);
		_html("<span>t1-ph</span>");
	}, void 0, "__tests__/template.marko_2*content");
	_html("</main>"), _trailers("</body></html>");
}, 1);
