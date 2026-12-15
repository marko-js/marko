// template.marko
const $setup = [[[
	"Tc",
	"a7",
	"a6"
]], ["a8"]];
_shells({
	a6: "a6",
	a10: "a10;D%c%;<div id=inner><!> <!></div>",
	a11: [[[["Pa", "a10"]]], ";b%;<!><!><!>"],
	a12: [[[[
		"Tc",
		"a11",
		"",
		"a2"
	]]], ";D%c%l%;<div id=outer><!> <!></div><!><!>"],
	a13: [[[["Pa", "a12"]]], ";b%;<!><!><!>"],
	a7: [[[[
		"Ta",
		"a13",
		"",
		"a5"
	]]], ";b%;<!><!><!>"],
	a: [$setup, "; D l%;<button> </button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_msg = _write_guard($scope0_reason, 3), $cg__input_msg = _client_guard($scope0_reason, 3), $wg__input_inner = _write_guard($scope0_reason, 4), $wi__input_msg__OR__input_inner = _write_if($scope0_reason, 0), $wg__input_outer = _write_guard($scope0_reason, 2), $wi__input_outer__OR__input_msg__OR__input_inner = _write_if($scope0_reason, 1), $wi__input_msg = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_msg__closures = /* @__PURE__ */ new Set();
	const $input_inner__closures = /* @__PURE__ */ new Set();
	const $input_outer__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", input.outer, (a) => {
				const $scope3_id = _scope_id();
				_html(`<div id=outer>${_text_mark($scope3_id, "a", input.msg, $wg__input_msg, $scope0_reason, 3)} ${_text_mark($scope3_id, "b", a, $wg__input_outer * 2, $scope0_reason, 2)}</div>`);
				_try($scope3_id, "c", () => {
					_scope_reason();
					const $scope4_id = _scope_id();
					_await($scope4_id, "a", input.inner, (b) => {
						const $scope5_id = _scope_id();
						_html(`<div id=inner>${_text_mark($scope5_id, "a", input.msg, $wg__input_msg, $scope0_reason, 3)} ${_text_mark($scope5_id, "b", b, $wg__input_inner * 2, $scope0_reason, 4)}</div>`);
						_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope5_id, "a0", $cg__input_msg);
						_subscribe(_unfilled_if($scope0_reason, 3) && $input_msg__closures, _scope($scope5_id, { Ck: $wi__input_msg && 1 }), $cg__input_msg && "a0", $wg__input_msg || $wg__input_inner);
						$wg__input_msg || $wg__input_inner || _resume_branch($scope5_id);
					}, 1, 0, 1, 0, $scope0_reason, 4);
					_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope4_id, "a1", 1);
					$wi__input_msg__OR__input_inner && _subscribe(_unfilled_if($scope0_reason, 4) && $input_inner__closures, _scope($scope4_id, { _: _scope_with_id($scope3_id) }), _client_guard($scope0_reason, 4) && "a1", 0);
					$wi__input_msg__OR__input_inner && _resume_branch($scope4_id);
				}, () => {
					_scope_reason();
					_scope_id();
					_html("<em>inner loading</em>");
				}, void 0, "a2");
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope3_id, "a3", $cg__input_msg);
				_subscribe(_unfilled_if($scope0_reason, 3) && $input_msg__closures, _scope($scope3_id, {}), $cg__input_msg && "a3", $wg__input_outer || $wg__input_msg);
				$wg__input_outer || $wg__input_msg || _resume_branch($scope3_id);
			}, 1, 0, 1, 0, $scope0_reason, 2);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a4", 1);
			$wi__input_outer__OR__input_msg__OR__input_inner && _subscribe(_unfilled_if($scope0_reason, 2) && $input_outer__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 2) && "a4", 0);
			$wi__input_outer__OR__input_msg__OR__input_inner && _resume_branch($scope2_id);
		}, () => {
			_scope_reason();
			_scope_id();
			_html("<em>outer loading</em>");
		}, void 0, "a5");
		$wi__input_outer__OR__input_msg__OR__input_inner && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("<em>failed</em>");
	}, 0, "a6", "a7");
	_script($scope0_id, "a8");
	_patch_let($scope0_id, "a9", count);
	_scope($scope0_id, {
		i: count,
		k: $wi__input_msg && _unfilled_if($scope0_reason, 3) && $input_msg__closures,
		l: _write_if($scope0_reason, 4) && _unfilled_if($scope0_reason, 4) && $input_inner__closures,
		j: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_outer__closures
	});
}, 1);
