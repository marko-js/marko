// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Ta",
	"a6",
	"a5"
]]];
_shells({
	a8: "a8;D%c%;<b><!> <!></b>",
	a5: [[[["Pa", "a8"], "a1"]]],
	a6: "a6;D ;<p> </p>",
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_fail__OR__input_msg = _unfilled_if($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 1), $wg__input_fail__OR__input_msg = _write_guard($scope0_reason, 0), $cg__input_msg = _client_guard($scope0_reason, 2), $wi__input_fail = _write_if($scope0_reason, 1), $wi__input_msg = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	const $input_msg__closures = /* @__PURE__ */ new Set();
	let p = Promise.resolve("x");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.fail ? boom(input.msg) : input.msg, $wg__input_fail__OR__input_msg, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 1) && $cg__input_fail && _patch_subscribe($scope1_id, "a2");
		_unfilled_if($scope0_reason, 2) && $cg__input_msg && _patch_subscribe($scope1_id, "a3");
		_patch_render($scope1_id, "a4", ((_filled_guard($scope0_reason, 1) ? " ^d" : "") + (_filled_guard($scope0_reason, 2) ? " ^e" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_msg__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_fail__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_fail && "a2", $wg__input_fail__OR__input_msg), $cg__input_msg && "a3", $wg__input_fail__OR__input_msg);
		$wg__input_fail__OR__input_msg || _resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason(), $wi__err_message = _write_if($scope2_reason, 0);
		const $scope2_id = _scope_id();
		const $catch_content__err_message__closures = /* @__PURE__ */ new Set();
		_await($scope2_id, "a", p, (x) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "a", x)} ${_text_mark($scope3_id, "b", err.message, 2, 4, 0)}</b>`);
			_subscribe(_unfilled_if() && $wi__err_message && $catch_content__err_message__closures, _scope($scope3_id, {}), "a0");
		}, 1, 1);
		_subscribe($p__closures, _scope($scope2_id, {
			_: _scope_with_id($scope0_id),
			j: $wi__err_message && _unfilled_if($scope2_reason, 0) && $catch_content__err_message__closures
		}), "a1", 0);
		_resume_branch($scope2_id);
	}, 0, "a5", "a6");
	_patch_let($scope0_id, "a7", p);
	_scope($scope0_id, {
		d: $wi__input_msg && $ui__input_fail__OR__input_msg && input.fail,
		e: $wi__input_fail && $ui__input_fail__OR__input_msg && input.msg,
		f: p,
		i: $p__closures,
		g: $wi__input_fail && $ui__input_fail__OR__input_msg && $input_fail__closures,
		h: $wi__input_msg && $ui__input_fail__OR__input_msg && $input_msg__closures
	}) || (_filled_guard($scope0_reason, 1) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.fail, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.msg, !_server_guard($scope0_reason, 2)));
}, 1);
