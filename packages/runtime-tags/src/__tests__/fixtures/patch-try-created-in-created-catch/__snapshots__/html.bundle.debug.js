// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_2*content"
]]];
_shells({
	"__tests__/template.marko_6*content": "__tests__/template.marko_6*content;D ;<em> </em>",
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content",
	"__tests__/template.marko_3*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_6*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_2*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_3*content",
		"__tests__/template.marko_5*content",
		"__tests__/template.marko_4*content"
	]]]],
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;D ;<p> </p>",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_fail__OR__input_msg = _unfilled_if($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 1), $wg__input_fail__OR__input_msg = _write_guard($scope0_reason, 0), $cg__input_msg = _client_guard($scope0_reason, 2), $wi__input_fail = _write_if($scope0_reason, 1), $wi__input_msg = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_fail__closures = new Set();
	const $input_msg__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.fail ? boom(input.msg) : input.msg, $wg__input_fail__OR__input_msg, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 1) && $cg__input_fail && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_fail#0:3/subscribe");
		_unfilled_if($scope0_reason, 2) && $cg__input_msg && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_msg#0:4/subscribe");
		_patch_render($scope1_id, "__tests__/template.marko_1_input_fail#0:3_input_msg#0:4/setup", ((_filled_guard($scope0_reason, 1) ? " ^input_fail" : "") + (_filled_guard($scope0_reason, 2) ? " ^input_msg" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_msg__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_fail__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2"), $cg__input_fail && "__tests__/template.marko_1_input_fail#0:3/subscribe", $wg__input_fail__OR__input_msg), $cg__input_msg && "__tests__/template.marko_1_input_msg#0:4/subscribe", $wg__input_fail__OR__input_msg);
		$wg__input_fail__OR__input_msg || _resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason(), $wi__err_message = _write_if($scope2_reason, 0);
		const $scope2_id = _scope_id();
		const $catch_content__err_message__closures = new Set();
		_try($scope2_id, "#text/0", () => {
			const $scope3_reason = _scope_reason();
			const $scope3_id = _scope_id();
			_await($scope3_id, "#text/0", resolveAfter(err.message), (value) => {
				const $scope6_id = _scope_id();
				_html(`<em>${_text_mark($scope6_id, "#text/0", value, 1, 4, 0)}</em>`);
				_scope($scope6_id, {}, "__tests__/template.marko", "9:8");
			}, 1);
			$wi__err_message && _subscribe(_unfilled_if() && $catch_content__err_message__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "8:6"), "__tests__/template.marko_3_err_message#2:3/subscribe", 0);
			$wi__err_message && _resume_branch($scope3_id);
		}, () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_html("loading");
		}, () => {
			_scope_reason();
			const $scope5_id = _scope_id();
			_html("inner caught");
		}, "__tests__/template.marko_4*content", "__tests__/template.marko_5*content", "__tests__/template.marko_3*content");
		$wi__err_message && _scope($scope2_id, { "ClosureScopes:err_message/7": _unfilled_if($scope2_reason, 0) && $catch_content__err_message__closures }, "__tests__/template.marko", "7:4");
	}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_scope($scope0_id, {
		input_fail: $wi__input_msg && $ui__input_fail__OR__input_msg && input.fail,
		input_msg: $wi__input_fail && $ui__input_fail__OR__input_msg && input.msg,
		"ClosureScopes:input_fail/5": $wi__input_fail && $ui__input_fail__OR__input_msg && $input_fail__closures,
		"ClosureScopes:input_msg/6": $wi__input_msg && $ui__input_fail__OR__input_msg && $input_msg__closures
	}, "__tests__/template.marko", 0, {
		input_fail: ["input.fail"],
		input_msg: ["input.msg"]
	}) || (_filled_guard($scope0_reason, 1) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_fail", input.fail, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_msg", input.msg, !_server_guard($scope0_reason, 2)));
}, 1);
