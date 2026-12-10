// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main><button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", resolveAfter("a", 1), (v) => {
			_scope_id();
			_html(_escape(v));
		}, 0);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading");
	}, void 0, "a0");
	_await($scope0_id, "d", resolveAfter("b", 2), (v) => {
		_scope_id();
		_html(_escape(v));
	}, 0);
	_html("</main>"), _trailers("</body></html>");
	_script($scope0_id, "a1");
	_scope($scope0_id, { e: count });
}, 1);
