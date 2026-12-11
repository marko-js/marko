// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_await($scope3_id, "a", rejectAfter(/* @__PURE__ */ new Error("e1"), 1), (v) => {
				_scope_id();
				_html(`<span>${_escape(v)}</span>`);
			}, 0);
		}, void 0, () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_portal_attr("body", "data-i", "n1-err");
			_portal_resume($scope4_id, "a1", 1);
			_html("<span class=c1>c1</span>");
		}, 0, "a2");
		_try($scope1_id, "b", () => {
			_scope_reason();
			const $scope6_id = _scope_id();
			_await($scope6_id, "a", rejectAfter(/* @__PURE__ */ new Error("e2"), 2), (v) => {
				_scope_id();
				_html(`<span>${_escape(v)}</span>`);
			}, 0);
		}, void 0, () => {
			_scope_reason();
			const $scope7_id = _scope_id();
			_portal_attr("body", "data-mode", "n2-err");
			_portal_class("body", "dark");
			_portal_resume($scope7_id, "a3", 1);
			_html("<span class=c2>c2</span>");
		}, 0, "a4");
		_await($scope1_id, "c", resolveAfter("outer", 3), (v) => {
			_scope_id();
			_html(`<span class=outer>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_portal_attr("body", "data-mode", "outer-ph");
		_portal_class("body", "dark");
		_portal_resume($scope2_id, "a0", 1);
		_html("<span>outer-ph</span>");
	}, void 0, "a5");
	_html("</main>"), _trailers("</body></html>");
}, 1);
