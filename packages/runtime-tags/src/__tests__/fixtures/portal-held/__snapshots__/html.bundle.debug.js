// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<div id=early></div>");
	_portal_class("#early", "early");
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_portal_class("#footer", "removed");
		_portal_resume($scope1_id, "__tests__/template.marko_1_#portal_resume#1/portal", 1, { "Portal:0": "#footer" }, 0, "Portal:0");
		_await($scope1_id, "#text/0", rejectAfter("no", 1), () => {
			const $scope3_id = _scope_id();
			_html("a");
		}, 0);
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("failed");
	}, 0, "__tests__/template.marko_2*content");
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_await($scope4_id, "#text/0", resolveAfter(0, 2), () => {
			const $scope6_id = _scope_id();
			_portal_class("#footer", "done");
			_portal_resume($scope6_id, "__tests__/template.marko_6_#portal_resume#0/portal", 1, { "Portal:0": "#footer" }, 0, "Portal:0");
		}, 0);
	}, () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_portal_class("#footer", "loading");
		_portal_resume($scope5_id, "__tests__/template.marko_5_#portal_resume#0/portal", 1, { "Portal:0": "#footer" }, 0, "Portal:0");
	}, void 0, "__tests__/template.marko_5*content");
	_await($scope0_id, "#text/2", resolveAfter(0, 3), () => {
		const $scope7_id = _scope_id();
		_html("late");
	}, 0);
	_html("<div id=footer></div>");
}, 1);
