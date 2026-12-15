// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(error) {
	throw error;
}
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/panel.marko_2*content",
	"__tests__/tags/panel.marko_1*content"
]]];
_shells({
	"__tests__/tags/panel.marko_2*content": "__tests__/tags/panel.marko_2*content;D ;<p> </p>",
	"__tests__/tags/panel.marko_1*content": "__tests__/tags/panel.marko_1*content",
	"__tests__/tags/panel.marko": [$setup$1, ";b%;<!><!><!>"]
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label__OR__input_error = _write_guard($scope0_reason, 0), $cg__input_error = _client_guard($scope0_reason, 2), $ui__input_label__OR__input_error = _unfilled_if($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_error__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.error ? boom(input.error) : input.label, $wg__input_label__OR__input_error, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 1) && $cg__input_label && _patch_subscribe($scope2_id, "__tests__/tags/panel.marko_2_input_label#0:3/subscribe");
		_unfilled_if($scope0_reason, 2) && $cg__input_error && _patch_subscribe($scope2_id, "__tests__/tags/panel.marko_2_input_error#0:4/subscribe");
		_patch_render($scope2_id, "__tests__/tags/panel.marko_2_input_label#0:3_input_error#0:4/setup", ((_filled_guard($scope0_reason, 1) ? " ^input_label" : "") + (_filled_guard($scope0_reason, 2) ? " ^input_error" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_error__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_label/5": $wi__input_label && 1
		}, "__tests__/tags/panel.marko", "4:2"), $cg__input_label && "__tests__/tags/panel.marko_2_input_label#0:3/subscribe", $wg__input_label__OR__input_error), $cg__input_error && "__tests__/tags/panel.marko_2_input_error#0:4/subscribe", $wg__input_label__OR__input_error);
		$wg__input_label__OR__input_error || _resume_branch($scope2_id);
	}, void 0, (err) => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id(), $ui__input_label = _unfilled_if($scope0_reason, 1);
		$ui__input_label && _patch_write($scope1_id, "PatchMarkedWrite:err_message", err?.message);
		const text = `${input.label}: ${err.message}`;
		_filled_guard((2 | $uf__input_label) << 1, 0) && _patch_write($scope1_id, "PatchMarkedWrite:text", text, !_server_guard((2 | $uf__input_label) << 1, 0));
		_html(`<b>${_text_mark($scope1_id, "#text/0", text, 1, (2 | $uf__input_label) << 1, 0)}</b>`);
		_script($scope1_id, "__tests__/tags/panel.marko_1_text#5", 1, _filled_guard((2 | $uf__input_label) << 1, 0));
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/panel.marko_1_input_label#0:3/subscribe");
		_patch_render($scope1_id, "__tests__/tags/panel.marko_1_input_label#0:3_err_message#3/setup", "err_message" + (_filled_guard($scope0_reason, 1) ? " ^input_label" : ""), (2 | $uf__input_label) << 1, 0);
		_subscribe($ui__input_label && $input_label__closures, _scope($scope1_id, {
			err_message: $ui__input_label && err?.message,
			text,
			_: _scope_with_id($scope0_id)
		}, "__tests__/tags/panel.marko", "6:4", {
			err_message: ["err.message", "6:11"],
			text: "7:12"
		}), $cg__input_label && "__tests__/tags/panel.marko_1_input_label#0:3/subscribe");
	}, 0, "__tests__/tags/panel.marko_1*content", "__tests__/tags/panel.marko_2*content");
	_scope($scope0_id, {
		input_label: input.label,
		input_error: $wi__input_label && $ui__input_label__OR__input_error && input.error,
		"ClosureScopes:input_label/5": $wi__input_label && $input_label__closures,
		"ClosureScopes:input_error/6": _write_if($scope0_reason, 2) && $ui__input_label__OR__input_error && $input_error__closures
	}, "__tests__/tags/panel.marko", 0, {
		input_label: ["input.label"],
		input_error: ["input.error"]
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko_0_input_label#3/subscribers", "input_label"), _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_error", input.error, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let label = "label";
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(14 | _updates_from($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	panel_default({
		label,
		error: input.error
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_label#5/fill", label);
	_scope($scope0_id, {
		label,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { label: "1:6" });
}, 1);
