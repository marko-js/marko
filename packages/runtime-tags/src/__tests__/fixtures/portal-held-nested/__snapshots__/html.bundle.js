// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_portal_body("body", () => {
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", resolveAfter("early", 1), (v) => {
			const $scope2_id = _scope_id();
			_html(`<p>${_escape(v)}</p>`);
			const $portal_mask = _portal_attr("body", "data-phase", v);
			_portal_resume($scope2_id, "a0", $portal_mask, { "S0": $portal_mask });
			_portal_body("body", () => {
				_scope_id();
				_html("<em>nested</em>");
			}, $scope2_id, "c");
		}, 0);
	});
	_await($scope0_id, "a", resolveAfter("late", 2), (v) => {
		_scope_id();
		_html(`<span>${_escape(v)}</span>`);
	}, 0);
}, 1);
