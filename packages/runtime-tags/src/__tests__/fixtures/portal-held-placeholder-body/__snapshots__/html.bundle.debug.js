// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", resolveAfter("fast", 1), (v) => {
			const $scope4_id = _scope_id();
			_html(`<span>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_portal_body("body", () => {
			const $scope3_id = _scope_id();
			_html("<div class=spinner>Loading</div>");
		}, $scope2_id, "#portal/0");
		_html("<span>loading</span>");
	}, void 0, "__tests__/template.marko_2*content");
	_await($scope0_id, "#text/1", resolveAfter("slow", 2), (v) => {
		const $scope5_id = _scope_id();
		_html(`<p class=slow>${_escape(v)}</p>`);
	}, 0);
	_html("</main><footer>end</footer>"), _trailers("</body></html>");
}, 1);
