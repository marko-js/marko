// template.marko
const $setup = [[["Pa", "a4"]]];
_shells({
	a2: "a2,<span>ok</span>",
	a1: "a1",
	a3: [[[[
		"Pa",
		"a2",
		"1"
	]]], ";b%;<!><!><!>"],
	a4: [[[[
		"Ta",
		"a3",
		"a1"
	]]], ";b%;<!><!><!>"],
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_fail = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", resolveAfter(1, 1), () => {
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", input.fail ? rejectAfter(/* @__PURE__ */ new Error("nope"), 1) : resolveAfter(1, 1), () => {
				_scope_id();
				_html("<span>ok</span>");
			}, 1, 0, 0, 0, $scope0_reason, 0, 1);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a0", 1);
			$wi__input_fail && _subscribe(_unfilled_if($scope0_reason, 0) && $input_fail__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 0) && "a0", 0);
			$wi__input_fail && _resume_branch($scope2_id);
		}, void 0, () => {
			_scope_reason();
			_scope_id();
			_html("<b>oops</b>");
		}, 0, "a1");
		$wi__input_fail && _scope($scope1_id, {});
	}, 1, 0, 1, 0, 0, 0);
	_scope($scope0_id, { e: $wi__input_fail && _unfilled_if($scope0_reason, 0) && $input_fail__closures });
}, 1);
