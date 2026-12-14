// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(error) {
	throw error;
}
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/panel.marko_3*content",
	"__tests__/tags/panel.marko_1*content"
]]];
_shells({
	"__tests__/tags/panel.marko_3*content": "__tests__/tags/panel.marko_3*content;D ;<p> </p>",
	"__tests__/tags/panel.marko_1*content": "__tests__/tags/panel.marko_1*content",
	"__tests__/tags/panel.marko": [$setup$1, ";b%;<!><!><!>"],
	"__tests__/tags/panel.marko_2*shell": "__tests__/tags/panel.marko_2*shell;D ;<em> </em>"
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items = _write_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 2), $cg__input_items = _client_guard($scope0_reason, 1), $cg__input_error = _client_guard($scope0_reason, 3), $wg__input_error = _write_guard($scope0_reason, 3), $sg__input_items = _server_guard($scope0_reason, 1), $wi__input_error = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_items__closures = new Set();
	const $input_error__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "#text/0", input.error ? boom(input.error) : "ok", $wg__input_error, $scope0_reason, 3)}</p>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope3_id, "__tests__/tags/panel.marko_3_input_error#0:5/subscribe", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_error__closures, _scope($scope3_id, { _: $wi__input_error && _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "4:2"), $cg__input_error && "__tests__/tags/panel.marko_3_input_error#0:5/subscribe", $wg__input_error);
		$wg__input_error || _resume_branch($scope3_id);
	}, void 0, (err) => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<b>${_text_mark($scope1_id, "#text/0", err.message, 1, 4, 0)}</b>`);
		_for_of(input.items, (item) => {
			const $scope2_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
			$fg__input_items && _patch_write($scope2_id, "PatchMarkedWrite:item", item, !$sg__input_items);
			_html(`<em>${_text_mark($scope2_id, "#text/0", item, $wg__input_items, $scope0_reason, 1)}</em>`);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/tags/panel.marko_2_input_label#0:4/subscribe");
			_script($scope2_id, "__tests__/tags/panel.marko_2_input_label#0:4_item#2", $wg__input_items, ($fg__input_items || $fg__input_label) && ($cg__input_label || $cg__input_items ? 2 : 1), (($fg__input_label ? " ^^input_label" : "") + ($fg__input_items ? " item" : "")).slice(1), "__tests__/tags/panel.marko_2_input_label#0:4_item#2/setup", $scope0_reason, 0);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, {
				item,
				_: _scope_with_id($scope1_id)
			}, "__tests__/tags/panel.marko", "8:6", { item: "8:10" }), $cg__input_label && "__tests__/tags/panel.marko_2_input_label#0:4/subscribe", $wg__input_items);
		}, 0, $scope1_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/tags/panel.marko_2*shell", $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/panel.marko_1_input_items#0:3/subscribe", $cg__input_items);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_items__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "6:4"), $cg__input_items && "__tests__/tags/panel.marko_1_input_items#0:3/subscribe");
	}, 0, "__tests__/tags/panel.marko_1*content", "__tests__/tags/panel.marko_3*content");
	_scope($scope0_id, {
		input_items: input.items,
		input_label: input.label,
		"ClosureScopes:input_label/7": _write_if($scope0_reason, 2) && $input_label__closures,
		"ClosureScopes:input_items/6": _write_if($scope0_reason, 1) && $input_items__closures,
		"ClosureScopes:input_error/8": $wi__input_error && _unfilled_if($scope0_reason, 3) && $input_error__closures
	}, "__tests__/tags/panel.marko", 0, {
		input_items: ["input.items"],
		input_label: ["input.label"]
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_items", input.items, !$sg__input_items) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko_0_input_items#3/subscribers", "input_items"), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko_0_input_label#4/subscribers", "input_label"));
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
	_set_scope_reason(38 | (_updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 0) << 7));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	panel_default({
		label,
		error: input.error,
		items: input.items
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_label#6/fill", label);
	_scope($scope0_id, {
		label,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { label: "1:6" });
}, 1);
