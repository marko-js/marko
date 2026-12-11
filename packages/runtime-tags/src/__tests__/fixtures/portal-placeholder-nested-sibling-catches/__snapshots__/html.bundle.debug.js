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
			_await($scope3_id, "#text/0", rejectAfter(new Error("e1"), 1), (v) => {
				const $scope5_id = _scope_id();
				_html(`<span>${_escape(v)}</span>`);
			}, 0);
		}, void 0, () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_portal_attr("body", "data-i", "n1-err");
			_portal_resume($scope4_id, "__tests__/template.marko_4_#portal_resume#0/portal", 1);
			_html("<span class=c1>c1</span>");
		}, 0, "__tests__/template.marko_4*content");
		_try($scope1_id, "#text/1", () => {
			_scope_reason();
			const $scope6_id = _scope_id();
			_await($scope6_id, "#text/0", rejectAfter(new Error("e2"), 2), (v) => {
				const $scope8_id = _scope_id();
				_html(`<span>${_escape(v)}</span>`);
			}, 0);
		}, void 0, () => {
			_scope_reason();
			const $scope7_id = _scope_id();
			_portal_attr("body", "data-mode", "n2-err");
			_portal_class("body", "dark");
			_portal_resume($scope7_id, "__tests__/template.marko_7_#portal_resume#0/portal", 1);
			_html("<span class=c2>c2</span>");
		}, 0, "__tests__/template.marko_7*content");
		_await($scope1_id, "#text/2", resolveAfter("outer", 3), (v) => {
			const $scope9_id = _scope_id();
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
