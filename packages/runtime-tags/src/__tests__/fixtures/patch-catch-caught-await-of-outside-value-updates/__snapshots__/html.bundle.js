// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Ta",
	"a8",
	"a5"
]]];
_shells({
	a7: "a7;D%c%;<b><!>:<!></b>",
	a8: "a8;D ;<p> </p>",
	a5: [[[["Pb", "a7"]]]],
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_fail__OR__input_label = _unfilled_if($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 2), $wg__input_fail__OR__input_label = _write_guard($scope0_reason, 0), $cg__input_label = _client_guard($scope0_reason, 3), $wi__input_fail = _write_if($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_data__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.fail ? boom(input.label) : "ok", $wg__input_fail__OR__input_label, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 2) && $cg__input_fail && _patch_subscribe($scope2_id, "a2");
		_unfilled_if($scope0_reason, 3) && $cg__input_label && _patch_subscribe($scope2_id, "a3");
		_patch_render($scope2_id, "a4", ((_filled_guard($scope0_reason, 2) ? " ^e" : "") + (_filled_guard($scope0_reason, 3) ? " ^f" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_fail && "a2", $wg__input_fail__OR__input_label), $cg__input_label && "a3", $wg__input_fail__OR__input_label);
		$wg__input_fail__OR__input_label || _resume_branch($scope2_id);
	}, void 0, (err) => {
		const $scope1_reason = _scope_reason(), $wi__err_message = _write_if($scope1_reason, 0);
		const $scope1_id = _scope_id();
		const $catch_content__err_message__closures = /* @__PURE__ */ new Set();
		_html(`<i>${_text_mark($scope1_id, "a", err.message, 1, 4, 0)}</i>`);
		_await($scope1_id, "b", input.data, (y) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "a", err.message, 1, 4, 0)}:${_text_mark($scope3_id, "b", y, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</b>`);
			_subscribe(_unfilled_if() && $wi__err_message && $catch_content__err_message__closures, _scope($scope3_id, {}), "a0");
		}, 1, 0, 0, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a1", 1);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_data__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			j: $wi__err_message && _unfilled_if($scope1_reason, 0) && $catch_content__err_message__closures
		}), _client_guard($scope0_reason, 1) && "a1");
	}, 0, "a5");
	_scope($scope0_id, {
		d: input.data,
		e: $wi__input_label && $ui__input_fail__OR__input_label && input.fail,
		f: $wi__input_fail && $ui__input_fail__OR__input_label && input.label,
		g: _write_if($scope0_reason, 1) && $input_data__closures,
		h: $wi__input_fail && $ui__input_fail__OR__input_label && $input_fail__closures,
		i: $wi__input_label && $ui__input_fail__OR__input_label && $input_label__closures
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.data, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a6", "d"), _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xe", input.fail, !_server_guard($scope0_reason, 2)), _filled_guard($scope0_reason, 3) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 3)));
}, 1);
