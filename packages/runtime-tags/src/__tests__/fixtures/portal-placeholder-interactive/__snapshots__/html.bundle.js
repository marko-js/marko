// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", resolveAfter("done", 1), (v) => {
			_scope_id();
			_html(`<span>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		let n = 0;
		const $portal_mask = _portal_class_item("body", "even", !0) | _portal_class_item("body", "odd", 0) << 1;
		_portal_resume($scope2_id, "a0", $portal_mask, { "S0": $portal_mask }, 1);
		_html(`<button id=flip>${_text_mark($scope2_id, "b", n)}</button>${_el_mark($scope2_id, "a")}`);
		_script($scope2_id, "a1");
		_scope($scope2_id, { d: n });
	}, void 0, "a2");
	_html("</main>"), _trailers("</body></html>");
}, 1);
