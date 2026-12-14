// template.marko
const ITEMS = [1];
_shells({
	a2: "a2;D%c%c%;<b><!> <!> <!></b>",
	a: "a !;b%;<!><!><!>",
	a1: [[[["Pa", "a2"], "a4"]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	let p = Promise.resolve("x");
	_for_of(ITEMS, (i) => {
		const $scope1_id = _scope_id();
		$input_label__closures ||= /* @__PURE__ */ new Set();
		_await($scope1_id, "a", p, (x) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "a", x)} ${_text_mark($scope2_id, "b", i, 0, 0, 0)} ${_text_mark($scope2_id, "c", input.label, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</b>`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a0", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope2_id, {}), $cg__input_label && "a0");
		}, 1, 1);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "a1", 0, 0);
	_patch_let($scope0_id, "a3", p);
	_scope($scope0_id, { f: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_label__closures });
}, 1);
