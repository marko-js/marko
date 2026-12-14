// template.marko
const $setup = [[["Pa", "a2"]]];
_shells({
	a2: "a2;D%c%;<p><!>:<!></p>",
	a: [$setup, ";b%bD ;<!><!><b> </b>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	_await($scope0_id, "a", p, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", x)}:${_text_mark($scope1_id, "b", input.label, $wg__input_label * 2, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a0", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, {}), $cg__input_label && "a0");
	}, 1, 1, 1);
	_html(`<b>${_text_mark($scope0_id, "b", input.label, $wg__input_label, $scope0_reason, 1)}</b>`);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a1", p);
	_scope($scope0_id, { h: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_label__closures });
}, 1);
