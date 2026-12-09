// template.marko
const $setup = [[["Pa", "a4"]]];
_shells({
	a3: "a3;D%c%;<b><!> <!></b>",
	a4: [[[["Pa", "a3"], "a1"]], ";b%;<!><!><!>"],
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	let p = Promise.resolve("x");
	_await($scope0_id, "a", resolveAfter(1, 1), () => {
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", p, (x) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "a", x)} ${_text_mark($scope2_id, "b", input.label, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</b>`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a0", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope2_id, {}), $cg__input_label && "a0");
		}, 1, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, {}), "a1", 0);
		_resume_branch($scope1_id);
	}, 1, 0, 1, 0, 0, 0);
	_patch_let($scope0_id, "a2", p);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_label__closures,
		g: $p__closures
	});
}, 1);
