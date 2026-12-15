// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_2*content"
]]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;D ;<p> </p>",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_fail__OR__input_message = _unfilled_if($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 1), $wg__input_fail__OR__input_message = _write_guard($scope0_reason, 0), $cg__input_message = _client_guard($scope0_reason, 2), $wi__input_fail = _write_if($scope0_reason, 1), $wi__input_message = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_fail__closures = new Set();
	const $input_message__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.fail ? boom(input.message) : "ok", $wg__input_fail__OR__input_message, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 1) && $cg__input_fail && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_fail#0:3/subscribe");
		_unfilled_if($scope0_reason, 2) && $cg__input_message && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_message#0:4/subscribe");
		_patch_render($scope1_id, "__tests__/template.marko_1_input_fail#0:3_input_message#0:4/setup", ((_filled_guard($scope0_reason, 1) ? " ^input_fail" : "") + (_filled_guard($scope0_reason, 2) ? " ^input_message" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_message__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_fail__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), $cg__input_fail && "__tests__/template.marko_1_input_fail#0:3/subscribe", $wg__input_fail__OR__input_message), $cg__input_message && "__tests__/template.marko_1_input_message#0:4/subscribe", $wg__input_fail__OR__input_message);
		$wg__input_fail__OR__input_message || _resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<b>${_text_mark($scope2_id, "#text/0", err.message, 1, 4, 0)}</b>`);
		_scope($scope2_id, {}, "__tests__/template.marko", "6:4");
	}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_scope($scope0_id, {
		input_fail: $wi__input_message && $ui__input_fail__OR__input_message && input.fail,
		input_message: $wi__input_fail && $ui__input_fail__OR__input_message && input.message,
		"ClosureScopes:input_fail/5": $wi__input_fail && $ui__input_fail__OR__input_message && $input_fail__closures,
		"ClosureScopes:input_message/6": $wi__input_message && $ui__input_fail__OR__input_message && $input_message__closures
	}, "__tests__/template.marko", 0, {
		input_fail: ["input.fail"],
		input_message: ["input.message"]
	}) || (_filled_guard($scope0_reason, 1) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_fail", input.fail, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_message", input.message, !_server_guard($scope0_reason, 2)));
}, 1);
