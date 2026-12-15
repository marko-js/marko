// template.marko
_shells({
	a6: "a6 !a3,<p>placeholder</p>",
	a1: "a1",
	a2: "a2 !a0,<p>caught</p>",
	a: "a;b%;<!><!><!>",
	a5: [[[[
		"Ta",
		"a2",
		"a1"
	], [
		"Tb",
		"a6",
		"",
		"a4"
	]]], ";b%b%;<!><!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html("<p>caught</p>");
				_script($scope2_id, "a0", 0);
			}, void 0, () => {
				_scope_reason();
				_scope_id();
				_html("failed");
			}, 0, "a1", "a2");
			_try($scope1_id, "b", () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_html("<p>placeholder</p>");
				_script($scope4_id, "a3", 0);
			}, () => {
				_scope_reason();
				_scope_id();
				_html("loading");
			}, void 0, "a4");
			_write_if($scope0_reason, 0) && _scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a5"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
