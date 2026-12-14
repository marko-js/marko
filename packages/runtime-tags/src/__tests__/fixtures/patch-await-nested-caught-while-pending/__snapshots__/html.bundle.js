// template.marko
const $setup = [[[
	"Tc",
	"a14",
	"",
	"a7"
], ["Pd", "a11"]], ["a9"]];
_shells({
	a3: "a3",
	a11: "a11;D%c%;<span id=last><!> <!></span>",
	a12: "a12;D%c%;<div id=inner><!> <!></div>",
	a4: [[[["Pa", "a12"]]], ";b%;<!><!><!>"],
	a13: [[[[
		"Tc",
		"a4",
		"a3",
		"a2"
	]]], ";D%c%l%;<div id=outer><!> <!></div><!><!>"],
	a14: [[[["Pa", "a13"]]], ";b%;<!><!><!>"],
	a: [$setup, "; D l%b%;<button> </button><!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_msg = _write_guard($scope0_reason, 3), $cg__input_msg = _client_guard($scope0_reason, 3), $wg__input_inner = _write_guard($scope0_reason, 4), $wi__input_msg__OR__input_inner = _write_if($scope0_reason, 0), $wg__input_outer = _write_guard($scope0_reason, 2), $wi__input_outer__OR__input_msg__OR__input_inner = _write_if($scope0_reason, 1), $wi__input_msg = _write_if($scope0_reason, 3), $wg__input_last = _write_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	const $input_msg__closures = /* @__PURE__ */ new Set();
	const $input_inner__closures = /* @__PURE__ */ new Set();
	const $input_outer__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.outer, (a) => {
			const $scope2_id = _scope_id();
			_html(`<div id=outer>${_text_mark($scope2_id, "a", input.msg, $wg__input_msg, $scope0_reason, 3)} ${_text_mark($scope2_id, "b", a, $wg__input_outer * 2, $scope0_reason, 2)}</div>`);
			_try($scope2_id, "c", () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "a", input.inner, (b) => {
					const $scope4_id = _scope_id();
					_html(`<div id=inner>${_text_mark($scope4_id, "a", input.msg, $wg__input_msg, $scope0_reason, 3)} ${_text_mark($scope4_id, "b", b, $wg__input_inner * 2, $scope0_reason, 4)}</div>`);
					_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope4_id, "a0", $cg__input_msg);
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_msg__closures, _scope($scope4_id, { Cm: $wi__input_msg && 1 }), $cg__input_msg && "a0", $wg__input_msg || $wg__input_inner);
					$wg__input_msg || $wg__input_inner || _resume_branch($scope4_id);
				}, 1, 0, 1, 0, $scope0_reason, 4);
				_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope3_id, "a1", 1);
				$wi__input_msg__OR__input_inner && _subscribe(_unfilled_if($scope0_reason, 4) && $input_inner__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), _client_guard($scope0_reason, 4) && "a1", 0);
				$wi__input_msg__OR__input_inner && _resume_branch($scope3_id);
			}, () => {
				_scope_reason();
				_scope_id();
				_html("<em>inner loading</em>");
			}, () => {
				_scope_reason();
				_scope_id();
				_html("<em>inner failed</em>");
			}, "a2", "a3", "a4");
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "a5", $cg__input_msg);
			_subscribe(_unfilled_if($scope0_reason, 3) && $input_msg__closures, _scope($scope2_id, {}), $cg__input_msg && "a5", $wg__input_outer || $wg__input_msg);
			$wg__input_outer || $wg__input_msg || _resume_branch($scope2_id);
		}, 1, 0, 1, 0, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a6", 1);
		$wi__input_outer__OR__input_msg__OR__input_inner && _subscribe(_unfilled_if($scope0_reason, 2) && $input_outer__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 2) && "a6", 0);
		$wi__input_outer__OR__input_msg__OR__input_inner && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>outer loading</em>");
	}, void 0, "a7");
	_await($scope0_id, "d", input.last, (c) => {
		const $scope5_id = _scope_id();
		_html(`<span id=last>${_text_mark($scope5_id, "a", input.msg, $wg__input_msg, $scope0_reason, 3)} ${_text_mark($scope5_id, "b", c, $wg__input_last * 2, $scope0_reason, 5)}</span>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope5_id, "a8", $cg__input_msg);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_msg__closures, _scope($scope5_id, { Cm: $wi__input_msg && 2 }), $cg__input_msg && "a8", $wg__input_msg || $wg__input_last);
		$wg__input_msg || $wg__input_last || _resume_branch($scope5_id);
	}, 1, 0, 1, 0, $scope0_reason, 5);
	_script($scope0_id, "a9");
	_patch_let($scope0_id, "a10", count);
	_scope($scope0_id, {
		k: count,
		m: $wi__input_msg && _unfilled_if($scope0_reason, 3) && $input_msg__closures,
		n: _write_if($scope0_reason, 4) && _unfilled_if($scope0_reason, 4) && $input_inner__closures,
		l: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_outer__closures
	});
}, 1);
