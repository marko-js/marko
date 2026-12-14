// template.marko
_shells({
	a2: "a2;D%c%;<span><!> <!></span>",
	a: "a;b%;<!><!><!>",
	a1: [[[["Pa", "a2"]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id();
		$input_label__closures ||= /* @__PURE__ */ new Set();
		_await($scope1_id, "a", resolveAfter(i, 1), (value) => {
			const $scope2_id = _scope_id();
			_html(`<span>${_text_mark($scope2_id, "a", value, 0, 0, 0)} ${_text_mark($scope2_id, "b", input.label, $wg__input_label * 2, $scope0_reason, 0)}</span>`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a0", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope2_id, {}), $cg__input_label && "a0", $wg__input_label);
			$wg__input_label || _resume_branch($scope2_id);
		}, 1, 0, 0, 0, 0, 0);
		$wi__input_label && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "a1", 0, 0);
	_scope($scope0_id, { e: $wi__input_label && _unfilled_if($scope0_reason, 0) && $input_label__closures });
}, 1);
