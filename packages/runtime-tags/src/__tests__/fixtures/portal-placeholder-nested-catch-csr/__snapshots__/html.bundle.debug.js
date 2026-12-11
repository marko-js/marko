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
			const $scope4_id = _scope_id();
			_await($scope4_id, "#text/0", rejectAfter(new Error("boom"), 1), (v) => {
				const $scope6_id = _scope_id();
				_html(`<span>${_escape(v)}</span>`);
			}, 0);
		}, void 0, () => {
			_scope_reason();
			const $scope5_id = _scope_id();
			_portal_attr("body", "data-mode", "inner");
			_portal_class("body", "dark");
			_portal_resume($scope5_id, "__tests__/template.marko_5_#portal_resume#0/portal", 1);
			_html("<span class=caught>inner-caught</span>");
		}, 0, "__tests__/template.marko_5*content");
		_await($scope1_id, "#text/1", resolveAfter("outer", 2), (v) => {
			const $scope7_id = _scope_id();
			_html(`<span class=outer>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		let on = false;
		_html(`<button id=on>toggle</button>${_el_mark($scope2_id, "#button/0")}`);
		_if(() => {
			if (on) {
				const $scope3_id = _scope_id();
				_portal_attr("body", "data-mode", "outer-ph");
				_portal_class("body", "dark");
				_portal_resume($scope3_id, "__tests__/template.marko_3_#portal_resume#0/portal", 1);
				_scope($scope3_id, {}, "__tests__/template.marko", "10:12");
				return 0;
			}
		}, $scope2_id, "#text/1");
		_script($scope2_id, "__tests__/template.marko_2");
		_scope($scope2_id, { on }, "__tests__/template.marko", "7:10", { on: "8:16" });
	}, void 0, "__tests__/template.marko_2*content");
	_html("</main>"), _trailers("</body></html>");
}, 1);
