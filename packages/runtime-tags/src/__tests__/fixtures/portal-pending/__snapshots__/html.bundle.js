// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_portal_attr("body", "data-mode", "ready");
		_portal_resume($scope1_id, "a1", 1);
		_await($scope1_id, "a", resolveAfter("done", 1), (v) => {
			_scope_id();
			_html(`<span>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_portal_attr("body", "data-mode", "loading");
		_portal_resume($scope2_id, "a0", 1);
	}, void 0, "a2");
}, 1);
