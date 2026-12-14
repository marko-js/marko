// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html("<div id=a></div>");
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_portal_body("#a", () => {
				const $scope2_id = _scope_id();
				_html("<span>one</span>");
				_portal_body("#a", () => {
					const $scope3_id = _scope_id();
					_html("<span>two</span>");
				}, $scope2_id, "#portal/0");
			}, $scope1_id, "#portal/0");
			_portal_body("#a", () => {
				const $scope4_id = _scope_id();
				_html("<span>three</span>");
			}, $scope1_id, "#portal/1");
			_scope($scope1_id, {}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button id=go>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_portal_body("body", () => {
		const $scope5_id = _scope_id();
		_html("<em>one</em>");
		_portal_body("body", () => {
			const $scope6_id = _scope_id();
			_html("<em>two</em>");
		});
	});
	_portal_body("body", () => {
		const $scope7_id = _scope_id();
		_html("<em>three</em>");
	});
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
