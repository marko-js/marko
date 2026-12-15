// template.marko
_shells({
	a1: "a1 Q=a",
	a2: "a2; ; ",
	a: "a;b%;<!><!><!>",
	a3: [[[[
		"Ta",
		"a2",
		"a1"
	]]], ";b%;<!><!><!>"]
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
				_html(_text_mark($scope2_id, "a", (() => {
					throw new Error("red");
				})(), 0, 0, 0));
				_scope($scope2_id, {});
			}, void 0, (err) => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_html(`${_style_html(`${_escape_style_value(err.message, $scope3_id, "a", "--M_a0", 4, 0)};`)}${_el_mark($scope3_id, "a")}<div class=caught></div>`);
				_scope($scope3_id, {});
			}, 0, "a1", "a2");
			_write_if($scope0_reason, 0) && _scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a3"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
