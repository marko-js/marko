// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><div id=slot></div><main>`);
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", resolveAfter("ready", 1), (v) => {
			const $scope5_id = _scope_id();
			_portal_class("body", "dark");
			const $portal_mask = _portal_attr("body", "data-mode", v);
			_portal_resume($scope5_id, "__tests__/template.marko_5_#portal_resume#1/portal", 1, { "Portal:0": $portal_mask });
			_html(`<span>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		let on = true;
		_html(`<button id=toggle>toggle</button>${_el_mark($scope2_id, "#button/0")}`);
		_if(() => {
			if (on) {
				const $scope3_id = _scope_id();
				_portal_attr("body", "data-mode", "ph");
				_portal_class("body", "dark");
				_portal_resume($scope3_id, "__tests__/template.marko_3_#portal_resume#0/portal", 1);
				_portal_body("#slot", () => {
					const $scope4_id = _scope_id();
					_html("<span class=ph-body>spinner</span>");
				}, $scope3_id, "#portal/1");
				_scope($scope3_id, {}, "__tests__/template.marko", "11:12");
				return 0;
			}
		}, $scope2_id, "#text/1");
		_script($scope2_id, "__tests__/template.marko_2");
		_scope($scope2_id, { on }, "__tests__/template.marko", "8:10", { on: "9:16" });
	}, void 0, "__tests__/template.marko_2*content");
	_html("</main>"), _trailers("</body></html>");
}, 1);
