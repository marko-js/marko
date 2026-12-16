// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<div id=early></div>");
	_portal_class("#early", "early");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_portal_class("#footer", "removed");
		_portal_resume($scope1_id, "a0", 1, { "S0": "#footer" }, 0, "S0");
		_await($scope1_id, "a", rejectAfter("no", 1), () => {
			_scope_id();
			_html("a");
		}, 0);
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("failed");
	}, 0, "a1");
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_await($scope4_id, "a", resolveAfter(0, 2), () => {
			const $scope6_id = _scope_id();
			_portal_class("#footer", "done");
			_portal_resume($scope6_id, "a3", 1, { "S0": "#footer" }, 0, "S0");
		}, 0);
	}, () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_portal_class("#footer", "loading");
		_portal_resume($scope5_id, "a2", 1, { "S0": "#footer" }, 0, "S0");
	}, void 0, "a4");
	_await($scope0_id, "c", resolveAfter(0, 3), () => {
		_scope_id();
		_html("late");
	}, 0);
	_html("<div id=footer></div>");
}, 1);
