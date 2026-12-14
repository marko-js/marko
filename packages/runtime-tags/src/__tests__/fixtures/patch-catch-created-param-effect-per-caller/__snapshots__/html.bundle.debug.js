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
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 1), $cg__input_name = _client_guard($scope0_reason, 2), $cg__input_error = _client_guard($scope0_reason, 3), $wg__input_error = _write_guard($scope0_reason, 3), $wi__input_error = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_name__closures = new Set();
	const $input_error__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.error ? boom(input.error) : "ok", $wg__input_error, $scope0_reason, 3)}</p>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/tags/panel.marko_2_input_error#0:5/subscribe", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_error__closures, _scope($scope2_id, { _: $wi__input_error && _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "4:2"), $cg__input_error && "__tests__/tags/panel.marko_2_input_error#0:5/subscribe", $wg__input_error);
		$wg__input_error || _resume_branch($scope2_id);
	}, void 0, () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id(), $fg__input_label = _filled_guard($scope0_reason, 1), $fg__input_name = _filled_guard($scope0_reason, 2);
		_html(`<em>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 1)}</em>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/panel.marko_1_input_label#0:3/subscribe", $cg__input_label);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/tags/panel.marko_1_input_name#0:4/subscribe");
		_script($scope1_id, "__tests__/tags/panel.marko_1_input_label#0:3_input_name#0:4", $wg__input_label, ($fg__input_label || $fg__input_name) && ($cg__input_label || $cg__input_name ? 2 : 1), (($fg__input_label ? " ^input_label" : "") + ($fg__input_name ? " ^input_name" : "")).slice(1), "__tests__/tags/panel.marko_1_input_label#0:3_input_name#0:4/setup", $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_name__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "6:4"), $cg__input_label && "__tests__/tags/panel.marko_1_input_label#0:3/subscribe", $wg__input_label), $cg__input_name && "__tests__/tags/panel.marko_1_input_name#0:4/subscribe", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, 0, "__tests__/tags/panel.marko_1*content", "__tests__/tags/panel.marko_2*content");
	_scope($scope0_id, {
		input_label: input.label,
		input_name: input.name,
		"ClosureScopes:input_label/6": _write_if($scope0_reason, 1) && $input_label__closures,
		"ClosureScopes:input_name/7": _write_if($scope0_reason, 2) && $input_name__closures,
		"ClosureScopes:input_error/8": $wi__input_error && _unfilled_if($scope0_reason, 3) && $input_error__closures
	}, "__tests__/tags/panel.marko", 0, {
		input_label: ["input.label"],
		input_name: ["input.name"]
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko_0_input_label#3/subscribers", "input_label"), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_name", input.name, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko_0_input_name#4/subscribers", "input_name"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<button class=rename>rename</button>${_w0}${_w1}<!>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)("b%c", "b%c");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/1>", $setup$1],
	["#childScope/2>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)("b%c", "b%c")};${((_w0, _w1) => `<button class=rename>rename</button>${_w0}${_w1}<!>`)($template$1, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 1), $uf__input_error = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let label = "label";
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(10 | $uf__input_error << 7);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	panel_default({
		name: "client",
		label,
		error: input.error
	});
	_patch_child_end();
	_set_scope_reason($uf__input_label << 1 | $uf__input_label << 3 | $uf__input_error << 7);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/2", 1);
	panel_default({
		name: "server",
		label: input.label,
		error: input.error
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_label#7/fill", label);
	_scope($scope0_id, {
		label,
		"#childScope/1": _existing_scope($childScope),
		"#childScope/2": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, { label: "1:6" });
}, 1);
