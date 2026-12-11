// template.marko
function boom(msg) {
	throw new Error(msg);
}
function dataFor(msg) {
	return msg === "L" ? Promise.resolve("l") : new Promise((resolve) => setTimeout(resolve, 10, "m"));
}
const $setup = [[[
	"Ta",
	"a6",
	"a4"
]]];
_shells({
	a5: "a5;D%c%;<b><!>:<!></b>",
	a4: [[[["Pb", "a5"]]]],
	a6: "a6;D ;<p> </p>",
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_fail__OR__input_label = _unfilled_if($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 1), $wg__input_fail__OR__input_label = _write_guard($scope0_reason, 0), $cg__input_label = _client_guard($scope0_reason, 2), $wi__input_fail = _write_if($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.fail ? boom(input.label) : "ok", $wg__input_fail__OR__input_label, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 1) && $cg__input_fail && _patch_subscribe($scope1_id, "a1");
		_unfilled_if($scope0_reason, 2) && $cg__input_label && _patch_subscribe($scope1_id, "a2");
		_patch_render($scope1_id, "a3", ((_filled_guard($scope0_reason, 1) ? " ^d" : "") + (_filled_guard($scope0_reason, 2) ? " ^e" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_fail__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_fail && "a1", $wg__input_fail__OR__input_label), $cg__input_label && "a2", $wg__input_fail__OR__input_label);
		$wg__input_fail__OR__input_label || _resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason(), $wi__err_message = _write_if($scope2_reason, 0);
		const $scope2_id = _scope_id();
		const $catch_content__err_message__closures = /* @__PURE__ */ new Set();
		_html(`<i>${_text_mark($scope2_id, "a", err.message, 1, 4, 0)}</i>`);
		_await($scope2_id, "b", dataFor(err.message), (y) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "a", err.message, 1, 4, 0)}:${_text_mark($scope3_id, "b", y, 2, 4, 0)}</b>`);
			_subscribe(_unfilled_if() && $wi__err_message && $catch_content__err_message__closures, _scope($scope3_id, {}), "a0");
		}, 1);
		_scope($scope2_id, { h: $wi__err_message && _unfilled_if($scope2_reason, 0) && $catch_content__err_message__closures });
	}, 0, "a4");
	_scope($scope0_id, {
		d: $wi__input_label && $ui__input_fail__OR__input_label && input.fail,
		e: $wi__input_fail && $ui__input_fail__OR__input_label && input.label,
		f: $wi__input_fail && $ui__input_fail__OR__input_label && $input_fail__closures,
		g: $wi__input_label && $ui__input_fail__OR__input_label && $input_label__closures
	}) || (_filled_guard($scope0_reason, 1) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.fail, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2)));
}, 1);
