// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html("<div id=a></div>");
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_portal_body("#a", () => {
				const $scope2_id = _scope_id();
				_html("<span>one</span>");
				_portal_body("#a", () => {
					_scope_id();
					_html("<span>two</span>");
				}, $scope2_id, "a");
			}, $scope1_id, "a");
			_portal_body("#a", () => {
				_scope_id();
				_html("<span>three</span>");
			}, $scope1_id, "b");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button id=go>toggle</button>${_el_mark($scope0_id, "b")}`);
	_portal_body("body", () => {
		_scope_id();
		_html("<em>one</em>");
		_portal_body("body", () => {
			_scope_id();
			_html("<em>two</em>");
		});
	});
	_portal_body("body", () => {
		_scope_id();
		_html("<em>three</em>");
	});
	_script($scope0_id, "a0");
	_scope($scope0_id, { e: open });
}, 1);
