// template.marko
_shells({
	a5: "a5 a3 a8;D ;<span> </span>",
	a: "a !a6; bD l%;<button>set</button><p> </p><!><!>",
	a4: [[[["Pa", "a5"]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	let $count__closures;
	let count = 1;
	_html(`<button>set</button>${_el_mark($scope0_id, "a")}<p>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id();
		$count__closures ||= /* @__PURE__ */ new Set();
		_await($scope1_id, "a", resolveAfter(i, 1), (value) => {
			const $scope2_id = _scope_id(), $fg__input_label = _filled_guard($scope0_reason, 0);
			_html(`<span>${_text_mark($scope2_id, "a", count + value)}</span>`);
			_patch_write($scope2_id, "wc", value, 1);
			_unfilled_if($scope0_reason, 0) && $cg__input_label && _patch_subscribe($scope2_id, "a1");
			_script($scope2_id, "a0", 1, $fg__input_label, $fg__input_label && "^^f", "a2", $scope0_reason, 0);
			_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope2_id, { c: value }), $cg__input_label && "a1"), "a3");
		}, 1, 0, 0, 0, 0, 0);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, 0, $scope0_id, "c", 1, 1, 1, 0, 0, "a4", 0, 0);
	_script($scope0_id, "a6");
	_patch_let($scope0_id, "a7", count);
	_scope($scope0_id, {
		f: input.label,
		h: _write_if($scope0_reason, 0) && $input_label__closures,
		i: $count__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 0));
}, 1);
