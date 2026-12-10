// template.marko
const $setup = [[["Pa", "a2"]], ["a1"]];
_shells({
	a2: "a2;D%c%;<p><!>:<!></p>",
	a: [$setup, ";b%b ;<!><!><button>interactive</button>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", Promise.resolve(1), (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 0)}:${_text_mark($scope1_id, "b", x, 0, 0, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a0", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, {}), $cg__input_label && "a0", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, 0, 0);
	_html(`<button>interactive</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, { f: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_label__closures });
}, 1);
