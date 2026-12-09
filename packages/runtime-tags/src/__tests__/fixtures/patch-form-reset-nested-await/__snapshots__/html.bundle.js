// template.marko
const $setup = [[["Pa", "a2"]]];
_shells({
	a1: "a1;D ;<form method=POST action=/inner><input name=inner></form>",
	a2: [[[["Pb", "a1"]]], ";D l%;<p> </p><!><!>"],
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_outer = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_inner__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.outer, (outer) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", outer, $wg__input_outer, $scope0_reason, 0)}</p>`);
		_await($scope1_id, "b", input.inner, (inner) => {
			const $scope2_id = _scope_id();
			_html(`<form method=POST action=/inner><input${_attr_input_value($scope2_id, "a", inner, 0, 1, $scope0_reason, 1)} name=inner>${_el_mark($scope2_id, "a", _write_guard($scope0_reason, 1))}</form>`);
			_scope($scope2_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a0", 1);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_inner__closures, _scope($scope1_id, {}), _client_guard($scope0_reason, 1) && "a0", $wg__input_outer);
		$wg__input_outer || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, { f: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_inner__closures });
}, 1);
