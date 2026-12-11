// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content"
]]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D%c%;<b><!>:<!></b>",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D ;<p> </p>",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/1", "__tests__/template.marko_3*content"]]]],
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_fail__OR__input_label = _unfilled_if($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 2), $wg__input_fail__OR__input_label = _write_guard($scope0_reason, 0), $cg__input_label = _client_guard($scope0_reason, 3), $wi__input_fail = _write_if($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_data__closures = new Set();
	const $input_fail__closures = new Set();
	const $input_label__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.fail ? boom(input.label) : "ok", $wg__input_fail__OR__input_label, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 2) && $cg__input_fail && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_fail#0:4/subscribe");
		_unfilled_if($scope0_reason, 3) && $cg__input_label && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_label#0:5/subscribe");
		_patch_render($scope2_id, "__tests__/template.marko_2_input_fail#0:4_input_label#0:5/setup", ((_filled_guard($scope0_reason, 2) ? " ^input_fail" : "") + (_filled_guard($scope0_reason, 3) ? " ^input_label" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), $cg__input_fail && "__tests__/template.marko_2_input_fail#0:4/subscribe", $wg__input_fail__OR__input_label), $cg__input_label && "__tests__/template.marko_2_input_label#0:5/subscribe", $wg__input_fail__OR__input_label);
		$wg__input_fail__OR__input_label || _resume_branch($scope2_id);
	}, void 0, (err) => {
		const $scope1_reason = _scope_reason(), $wi__err_message = _write_if($scope1_reason, 0);
		const $scope1_id = _scope_id();
		const $catch_content__err_message__closures = new Set();
		_html(`<i>${_text_mark($scope1_id, "#text/0", err.message, 1, 4, 0)}</i>`);
		_await($scope1_id, "#text/1", input.data, (y) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "#text/0", err.message, 1, 4, 0)}:${_text_mark($scope3_id, "#text/1", y, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</b>`);
			_subscribe(_unfilled_if() && $wi__err_message && $catch_content__err_message__closures, _scope($scope3_id, {}, "__tests__/template.marko", "8:6"), "__tests__/template.marko_3_err_message#1:4/subscribe");
		}, 1, 0, 0, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_data#0:3/subscribe", 1);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_data__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"ClosureScopes:err_message/9": $wi__err_message && _unfilled_if($scope1_reason, 0) && $catch_content__err_message__closures
		}, "__tests__/template.marko", "6:4"), _client_guard($scope0_reason, 1) && "__tests__/template.marko_1_input_data#0:3/subscribe");
	}, 0, "__tests__/template.marko_1*content");
	_scope($scope0_id, {
		input_data: input.data,
		input_fail: $wi__input_label && $ui__input_fail__OR__input_label && input.fail,
		input_label: $wi__input_fail && $ui__input_fail__OR__input_label && input.label,
		"ClosureScopes:input_data/6": _write_if($scope0_reason, 1) && $input_data__closures,
		"ClosureScopes:input_fail/7": $wi__input_fail && $ui__input_fail__OR__input_label && $input_fail__closures,
		"ClosureScopes:input_label/8": $wi__input_label && $ui__input_fail__OR__input_label && $input_label__closures
	}, "__tests__/template.marko", 0, {
		input_data: ["input.data"],
		input_fail: ["input.fail"],
		input_label: ["input.label"]
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_data", input.data, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_data#3/subscribers", "input_data"), _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_fail", input.fail, !_server_guard($scope0_reason, 2)), _filled_guard($scope0_reason, 3) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 3)));
}, 1);
