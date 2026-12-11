// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", resolveAfter("fast", 1), (v) => {
			const $scope3_id = _scope_id();
			_portal_body("body", () => {
				_scope_id();
				_html(`<div class=modal>${_escape(v)}</div>`);
			}, $scope3_id, "b");
			_html(`<span>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<span>loading fast</span>");
	}, void 0, "a0");
	_await($scope0_id, "b", resolveAfter("slow", 2), (v) => {
		_scope_id();
		_html(`<p class=slow>${_escape(v)}</p>`);
	}, 0);
	_html("</main><footer>end</footer>"), _trailers("</body></html>");
}, 1);
