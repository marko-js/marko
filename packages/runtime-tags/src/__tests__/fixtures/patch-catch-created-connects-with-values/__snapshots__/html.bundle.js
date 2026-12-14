// template.marko
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"Ta",
	"a4",
	"a3"
]]];
_shells({
	a3: "a3",
	a4: "a4;D ;<p> </p>",
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_fail__OR__input_message = _unfilled_if($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 1), $wg__input_fail__OR__input_message = _write_guard($scope0_reason, 0), $cg__input_message = _client_guard($scope0_reason, 2), $wi__input_fail = _write_if($scope0_reason, 1), $wi__input_message = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	const $input_message__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.fail ? boom(input.message) : "ok", $wg__input_fail__OR__input_message, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 1) && $cg__input_fail && _patch_subscribe($scope1_id, "a0");
		_unfilled_if($scope0_reason, 2) && $cg__input_message && _patch_subscribe($scope1_id, "a1");
		_patch_render($scope1_id, "a2", ((_filled_guard($scope0_reason, 1) ? " ^d" : "") + (_filled_guard($scope0_reason, 2) ? " ^e" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_message__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_fail__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_fail && "a0", $wg__input_fail__OR__input_message), $cg__input_message && "a1", $wg__input_fail__OR__input_message);
		$wg__input_fail__OR__input_message || _resume_branch($scope1_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<b>${_text_mark($scope2_id, "a", err.message, 1, 4, 0)}</b>`);
		_scope($scope2_id, {});
	}, 0, "a3", "a4");
	_scope($scope0_id, {
		d: $wi__input_message && $ui__input_fail__OR__input_message && input.fail,
		e: $wi__input_fail && $ui__input_fail__OR__input_message && input.message,
		f: $wi__input_fail && $ui__input_fail__OR__input_message && $input_fail__closures,
		g: $wi__input_message && $ui__input_fail__OR__input_message && $input_message__closures
	}) || (_filled_guard($scope0_reason, 1) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.fail, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.message, !_server_guard($scope0_reason, 2)));
}, 1);
