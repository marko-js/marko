// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", resolveAfter("ready", 1), (v) => {
			const $scope3_id = _scope_id();
			_portal_class("body", "dark");
			const $portal_mask2 = _portal_attr("body", "data-mode", v);
			_portal_resume($scope3_id, "__tests__/template.marko_3_#portal_resume#1/portal", 1, { "Portal:0": $portal_mask2 });
			_html(`<span>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		let n = 0;
		_portal_class("body", "dark");
		const $portal_mask = _portal_attr("body", "data-mode", n % 2 ? "odd" : "even") | _portal_class_item("body", "flipped", !!(n % 2)) << 1;
		_portal_resume($scope2_id, "__tests__/template.marko_2_#portal_resume#2/portal", 1, { "Portal:0": $portal_mask }, 1);
		_html(`<button id=flip>${_text_mark($scope2_id, "#text/1", n)}</button>${_el_mark($scope2_id, "#button/0")}`);
		_script($scope2_id, "__tests__/template.marko_2");
		_scope($scope2_id, { n }, "__tests__/template.marko", "7:10", { n: "8:16" });
	}, void 0, "__tests__/template.marko_2*content");
	_html("</main>"), _trailers("</body></html>");
}, 1);
