// template.marko
const $setup = [[[
	"Tc",
	"a6",
	"",
	"a3"
]], ["a0"]];
_shells({
	a4: "a4",
	a8: "a8;D%;<div id=done><!> done</div>",
	a7: [[[["Pa", "a8"]]], ";b%;<!><!><!>"],
	a6: [[[[
		"Ta",
		"a7",
		"a4"
	]]], ";D%;<section><!></section>"],
	a: [$setup, "; D l%;<button> </button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_msg = _client_guard($scope0_reason, 2), $wg__input_msg = _write_guard($scope0_reason, 2), $wi__input_promise__OR__input_msg = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_msg__closures = /* @__PURE__ */ new Set();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html("<section>");
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", input.promise, () => {
				const $scope3_id = _scope_id();
				_html(`<div id=done>${_text_mark($scope3_id, "a", input.msg, $wg__input_msg, $scope0_reason, 2)} done</div>`);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "a2", $cg__input_msg);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_msg__closures, _scope($scope3_id, {}), $cg__input_msg && "a2", $wg__input_msg);
				$wg__input_msg || _resume_branch($scope3_id);
			}, 1, 0, 1, $scope0_reason, 1);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a1", 1);
			$wi__input_promise__OR__input_msg && _subscribe(_unfilled_if($scope0_reason, 1) && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 1) && "a1", 0);
			$wi__input_promise__OR__input_msg && _resume_branch($scope2_id);
		}, void 0, () => {
			_scope_reason();
			_scope_id();
			_html("<p>oops</p>");
		}, 0, "a4", "a7");
		_html("</section>");
		$wi__input_promise__OR__input_msg && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a3");
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a5", count);
	_scope($scope0_id, {
		h: count,
		j: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_msg__closures,
		i: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_promise__closures
	});
}, 1);
