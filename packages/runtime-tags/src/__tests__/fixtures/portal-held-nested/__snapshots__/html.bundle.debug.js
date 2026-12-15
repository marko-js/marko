// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_portal_body("body", () => {
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", resolveAfter("early", 1), (v) => {
			const $scope2_id = _scope_id();
			_html(`<p>${_escape(v)}</p>`);
			const $portal_mask = _portal_attr("body", "data-phase", v);
			_portal_resume($scope2_id, "__tests__/template.marko_2_#portal_resume#1/portal", $portal_mask, { "Portal:0": $portal_mask });
			_portal_body("body", () => {
				const $scope3_id = _scope_id();
				_html("<em>nested</em>");
			}, $scope2_id, "#portal/2");
		}, 0);
	});
	_await($scope0_id, "#text/0", resolveAfter("late", 2), (v) => {
		const $scope4_id = _scope_id();
		_html(`<span>${_escape(v)}</span>`);
	}, 0);
}, 1);
