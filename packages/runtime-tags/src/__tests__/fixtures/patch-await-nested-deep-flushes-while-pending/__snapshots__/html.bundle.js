// template.marko
const $setup = [[[
	"Tc",
	"a16",
	"",
	"a8"
]], ["a9"]];
_shells({
	a11: "a11;D%c%;<div id=inner><!> <!></div>",
	a12: [[[["Pa", "a11"]]], ";b%;<!><!><!>"],
	a13: [[[[
		"Tc",
		"a12",
		"",
		"a2"
	]]], ";D%c%l%;<div id=middle><!> <!></div><!><!>"],
	a14: [[[["Pa", "a13"]]], ";b%;<!><!><!>"],
	a15: [[[[
		"Tc",
		"a14",
		"",
		"a5"
	]]], ";D%c%l%;<div id=outer><!> <!></div><!><!>"],
	a16: [[[["Pa", "a15"]]], ";b%;<!><!><!>"],
	a: [$setup, "; D l%;<button> </button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_msg = _write_guard($scope0_reason, 4), $cg__input_msg = _client_guard($scope0_reason, 4), $wg__input_inner = _write_guard($scope0_reason, 6), $wi__input_msg__OR__input_inner = _write_if($scope0_reason, 0), $wi__input_msg = _write_if($scope0_reason, 4), $wg__input_middle = _write_guard($scope0_reason, 5), $wi__input_msg__OR__input_middle__OR__input_inner = _write_if($scope0_reason, 1), $wg__input_outer = _write_guard($scope0_reason, 3), $wi__input_outer__OR__input_msg__OR__input_middle__OR__input_inner = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_msg__closures = /* @__PURE__ */ new Set();
	const $input_inner__closures = /* @__PURE__ */ new Set();
	const $input_middle__closures = /* @__PURE__ */ new Set();
	const $input_outer__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.outer, (a) => {
			const $scope2_id = _scope_id();
			_html(`<div id=outer>${_text_mark($scope2_id, "a", input.msg, $wg__input_msg, $scope0_reason, 4)} ${_text_mark($scope2_id, "b", a, $wg__input_outer * 2, $scope0_reason, 3)}</div>`);
			_try($scope2_id, "c", () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "a", input.middle, (b) => {
					const $scope4_id = _scope_id();
					_html(`<div id=middle>${_text_mark($scope4_id, "a", input.msg, $wg__input_msg, $scope0_reason, 4)} ${_text_mark($scope4_id, "b", b, $wg__input_middle * 2, $scope0_reason, 5)}</div>`);
					_try($scope4_id, "c", () => {
						_scope_reason();
						const $scope5_id = _scope_id();
						_await($scope5_id, "a", input.inner, (c) => {
							const $scope6_id = _scope_id();
							_html(`<div id=inner>${_text_mark($scope6_id, "a", input.msg, $wg__input_msg, $scope0_reason, 4)} ${_text_mark($scope6_id, "b", c, $wg__input_inner * 2, $scope0_reason, 6)}</div>`);
							_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope6_id, "a0", $cg__input_msg);
							_subscribe(_unfilled_if($scope0_reason, 4) && $input_msg__closures, _scope($scope6_id, { Cl: $wi__input_msg && 2 }), $cg__input_msg && "a0", $wg__input_msg || $wg__input_inner);
							$wg__input_msg || $wg__input_inner || _resume_branch($scope6_id);
						}, 1, 0, 1, 0, $scope0_reason, 6);
						_unfilled_if($scope0_reason, 6) && _patch_subscribe($scope5_id, "a1", 1);
						$wi__input_msg__OR__input_inner && _subscribe(_unfilled_if($scope0_reason, 6) && $input_inner__closures, _scope($scope5_id, { _: _scope_with_id($scope4_id) }), _client_guard($scope0_reason, 6) && "a1", 0);
						$wi__input_msg__OR__input_inner && _resume_branch($scope5_id);
					}, () => {
						_scope_reason();
						_scope_id();
						_html("<em>inner loading</em>");
					}, void 0, "a2");
					_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope4_id, "a3", $cg__input_msg);
					_subscribe(_unfilled_if($scope0_reason, 4) && $input_msg__closures, _scope($scope4_id, { Cl: $wi__input_msg && 1 }), $cg__input_msg && "a3", $wg__input_msg || $wg__input_middle);
					$wg__input_msg || $wg__input_middle || _resume_branch($scope4_id);
				}, 1, 0, 1, 0, $scope0_reason, 5);
				_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope3_id, "a4", 1);
				$wi__input_msg__OR__input_middle__OR__input_inner && _subscribe(_unfilled_if($scope0_reason, 5) && $input_middle__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), _client_guard($scope0_reason, 5) && "a4", 0);
				$wi__input_msg__OR__input_middle__OR__input_inner && _resume_branch($scope3_id);
			}, () => {
				_scope_reason();
				_scope_id();
				_html("<em>middle loading</em>");
			}, void 0, "a5");
			_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "a6", $cg__input_msg);
			_subscribe(_unfilled_if($scope0_reason, 4) && $input_msg__closures, _scope($scope2_id, {}), $cg__input_msg && "a6", $wg__input_outer || $wg__input_msg);
			$wg__input_outer || $wg__input_msg || _resume_branch($scope2_id);
		}, 1, 0, 1, 0, $scope0_reason, 3);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "a7", 1);
		$wi__input_outer__OR__input_msg__OR__input_middle__OR__input_inner && _subscribe(_unfilled_if($scope0_reason, 3) && $input_outer__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 3) && "a7", 0);
		$wi__input_outer__OR__input_msg__OR__input_middle__OR__input_inner && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>outer loading</em>");
	}, void 0, "a8");
	_script($scope0_id, "a9");
	_patch_let($scope0_id, "a10", count);
	_scope($scope0_id, {
		j: count,
		l: $wi__input_msg && _unfilled_if($scope0_reason, 4) && $input_msg__closures,
		n: _write_if($scope0_reason, 6) && _unfilled_if($scope0_reason, 6) && $input_inner__closures,
		m: _write_if($scope0_reason, 5) && _unfilled_if($scope0_reason, 5) && $input_middle__closures,
		k: _write_if($scope0_reason, 3) && _unfilled_if($scope0_reason, 3) && $input_outer__closures
	});
}, 1);
