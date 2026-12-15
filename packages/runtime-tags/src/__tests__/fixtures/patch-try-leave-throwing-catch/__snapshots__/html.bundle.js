// template.marko
function required(value) {
	if (!value) throw new Error("missing");
	return value;
}
const $setup = [[[
	"Ta",
	"a5",
	"a4"
]]];
_shells({
	a4: "a4",
	a3: "a3;D ;<em> </em>",
	a2: "a2",
	a5: [[[[
		"Ta",
		"a3",
		"a2"
	]]], ";b%;<!><!><!>"],
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_message = _client_guard($scope0_reason, 0), $wg__input_message = _write_guard($scope0_reason, 0), $cg__input_result = _client_guard($scope0_reason, 1), $wg__input_result = _write_guard($scope0_reason, 1), $wi__input_result = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_message__closures = /* @__PURE__ */ new Set();
	const $input_result__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "a", required(input.result), $wg__input_result, $scope0_reason, 1)}</em>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "a1", $cg__input_result);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_result__closures, _scope($scope3_id, { _: $wi__input_result && _scope_with_id($scope1_id) }), $cg__input_result && "a1", $wg__input_result);
			$wg__input_result || _resume_branch($scope3_id);
		}, void 0, () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "a", required(input.message), $wg__input_message, $scope0_reason, 0)}</p>`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a0", $cg__input_message);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_message__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_message && "a0", $wg__input_message);
			$wg__input_message || _resume_branch($scope2_id);
		}, 0, "a2", "a3");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("unavailable");
	}, 0, "a4", "a5");
	_scope($scope0_id, {
		d: input.message,
		f: _write_if($scope0_reason, 0) && $input_message__closures,
		g: $wi__input_result && _unfilled_if($scope0_reason, 1) && $input_result__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.message, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a6", "d");
}, 1);
