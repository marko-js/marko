// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Ta",
	"a8",
	"a7"
]]];
_shells({
	a9: "a9;D ;<em> </em>",
	a2: "a2",
	a3: [[[["Pa", "a9"]]], ";b%;<!><!><!>"],
	a7: [[[[
		"Ta",
		"a3",
		"a2",
		"a1"
	]]]],
	a8: "a8;D ;<p> </p>",
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_fail__OR__input_msg = _unfilled_if($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 1), $wg__input_fail__OR__input_msg = _write_guard($scope0_reason, 0), $cg__input_msg = _client_guard($scope0_reason, 2), $wi__input_fail = _write_if($scope0_reason, 1), $wi__input_msg = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	const $input_msg__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.fail ? boom(input.msg) : input.msg, $wg__input_fail__OR__input_msg, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 1) && $cg__input_fail && _patch_subscribe($scope1_id, "a4");
		_unfilled_if($scope0_reason, 2) && $cg__input_msg && _patch_subscribe($scope1_id, "a5");
		_patch_render($scope1_id, "a6", ((_filled_guard($scope0_reason, 1) ? " ^d" : "") + (_filled_guard($scope0_reason, 2) ? " ^e" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_msg__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_fail__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_fail && "a4", $wg__input_fail__OR__input_msg), $cg__input_msg && "a5", $wg__input_fail__OR__input_msg);
		$wg__input_fail__OR__input_msg || _resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason(), $wi__err_message = _write_if($scope2_reason, 0);
		const $scope2_id = _scope_id();
		const $catch_content__err_message__closures = /* @__PURE__ */ new Set();
		_try($scope2_id, "a", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_await($scope3_id, "a", resolveAfter(err.message), (value) => {
				const $scope6_id = _scope_id();
				_html(`<em>${_text_mark($scope6_id, "a", value, 1, 4, 0)}</em>`);
				_scope($scope6_id, {});
			}, 1);
			$wi__err_message && _subscribe(_unfilled_if() && $catch_content__err_message__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), "a0", 0);
			$wi__err_message && _resume_branch($scope3_id);
		}, () => {
			_scope_reason();
			_scope_id();
			_html("loading");
		}, () => {
			_scope_reason();
			_scope_id();
			_html("inner caught");
		}, "a1", "a2", "a3");
		$wi__err_message && _scope($scope2_id, { h: _unfilled_if($scope2_reason, 0) && $catch_content__err_message__closures });
	}, 0, "a7", "a8");
	_scope($scope0_id, {
		d: $wi__input_msg && $ui__input_fail__OR__input_msg && input.fail,
		e: $wi__input_fail && $ui__input_fail__OR__input_msg && input.msg,
		f: $wi__input_fail && $ui__input_fail__OR__input_msg && $input_fail__closures,
		g: $wi__input_msg && $ui__input_fail__OR__input_msg && $input_msg__closures
	}) || (_filled_guard($scope0_reason, 1) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.fail, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.msg, !_server_guard($scope0_reason, 2)));
}, 1);
