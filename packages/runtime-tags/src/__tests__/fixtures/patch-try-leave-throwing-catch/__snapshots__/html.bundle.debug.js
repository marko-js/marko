// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function required(value) {
	if (!value) throw new Error("missing");
	return value;
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_4*content"
]]];
_shells({
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content",
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D ;<em> </em>",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_3*content",
		"__tests__/template.marko_2*content"
	]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_message = _client_guard($scope0_reason, 0), $wg__input_message = _write_guard($scope0_reason, 0), $cg__input_result = _client_guard($scope0_reason, 1), $wg__input_result = _write_guard($scope0_reason, 1), $wi__input_result = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_message__closures = new Set();
	const $input_result__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "#text/0", () => {
			const $scope3_reason = _scope_reason();
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "#text/0", required(input.result), $wg__input_result, $scope0_reason, 1)}</em>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_result#0:4/subscribe", $cg__input_result);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_result__closures, _scope($scope3_id, { _: $wi__input_result && _scope_with_id($scope1_id) }, "__tests__/template.marko", "7:4"), $cg__input_result && "__tests__/template.marko_3_input_result#0:4/subscribe", $wg__input_result);
			$wg__input_result || _resume_branch($scope3_id);
		}, void 0, () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "#text/0", required(input.message), $wg__input_message, $scope0_reason, 0)}</p>`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_message#0:3/subscribe", $cg__input_message);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_message__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "9:6"), $cg__input_message && "__tests__/template.marko_2_input_message#0:3/subscribe", $wg__input_message);
			$wg__input_message || _resume_branch($scope2_id);
		}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_3*content");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2");
	}, void 0, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("unavailable");
	}, 0, "__tests__/template.marko_4*content", "__tests__/template.marko_1*content");
	_scope($scope0_id, {
		input_message: input.message,
		"ClosureScopes:input_message/5": _write_if($scope0_reason, 0) && $input_message__closures,
		"ClosureScopes:input_result/6": $wi__input_result && _unfilled_if($scope0_reason, 1) && $input_result__closures
	}, "__tests__/template.marko", 0, { input_message: ["input.message"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_message", input.message, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_message#3/subscribers", "input_message");
}, 1);
