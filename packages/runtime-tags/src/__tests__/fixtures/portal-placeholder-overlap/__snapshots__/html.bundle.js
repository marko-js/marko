// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", resolveAfter("ready", 1), (v) => {
			const $scope3_id = _scope_id();
			_portal_class("body", "dark");
			const $portal_mask2 = _portal_attr("body", "data-mode", v);
			_portal_resume($scope3_id, "a2", 1, { "S0": $portal_mask2 });
			_html(`<span>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		let n = 0;
		_portal_class("body", "dark");
		const $portal_mask = _portal_attr("body", "data-mode", "even") | _portal_class_item("body", "flipped", false) << 1;
		_portal_resume($scope2_id, "a0", 1, { "S0": $portal_mask }, 1);
		_html(`<button id=flip>${_text_mark($scope2_id, "b", n)}</button>${_el_mark($scope2_id, "a")}`);
		_script($scope2_id, "a1");
		_scope($scope2_id, { d: n });
	}, void 0, "a3");
	_html("</main>"), _trailers("</body></html>");
}, 1);
