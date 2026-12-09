// template.marko
const $setup = [[["Pa", "a2"]]];
_shells({
	a1: "a1;D%c%;<span><!> <!></span>",
	a2: [[[["Pa", "a1"]]], ";b%;<!><!><!>"],
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", resolveAfter(1, 1), (value) => {
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", resolveAfter(input.label, 1), (label) => {
			const $scope2_id = _scope_id();
			_html(`<span>${_text_mark($scope2_id, "a", value, 0, 0, 0)} ${_text_mark($scope2_id, "b", label, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</span>`);
			_scope($scope2_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a0", 1);
		$wi__input_label && _subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, {}), _client_guard($scope0_reason, 0) && "a0", 0);
		$wi__input_label && _resume_branch($scope1_id);
	}, 1, 0, 1, 0, 0, 0);
	_scope($scope0_id, { e: $wi__input_label && _unfilled_if($scope0_reason, 0) && $input_label__closures });
}, 1);
