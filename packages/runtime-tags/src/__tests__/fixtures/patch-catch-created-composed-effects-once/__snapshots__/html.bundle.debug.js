// tags/rows.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = [[]];
_shells({
	"__tests__/tags/rows.marko": "__tests__/tags/rows.marko;b%;<!><!><!>",
	"__tests__/tags/rows.marko_1*shell": "__tests__/tags/rows.marko_1*shell;D ;<u> </u>"
});
var rows_default = _template("__tests__/tags/rows.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_for_of([1, 2], (item) => {
		const $scope1_id = _scope_id(), $fg__input_error = _filled_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
		_html(`<u>${_text_mark($scope1_id, "#text/0", item, 0, 0, 0)}</u>`);
		_patch_write($scope1_id, "PatchWrite:item", item, 1);
		_script($scope1_id, "__tests__/tags/rows.marko_1_input_error#0:3_input_label#0:4_item#2", 0, ($fg__input_error || $fg__input_label) && (_client_guard($scope0_reason, 1) || _client_guard($scope0_reason, 2) ? 2 : 1), (($fg__input_error ? " ^input_error" : "") + ($fg__input_label ? " ^input_label" : "")).slice(1), "__tests__/tags/rows.marko_1_input_error#0:3_input_label#0:4_item#2/setup", $scope0_reason, 0);
		_scope($scope1_id, {
			item,
			_: _scope_with_id($scope0_id)
		}, "__tests__/tags/rows.marko", "1:2", { item: "1:6" });
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/rows.marko_1*shell", 0, 0);
	_scope($scope0_id, {
		input_error: input.error,
		input_label: input.label
	}, "__tests__/tags/rows.marko", 0, {
		input_error: ["input.error"],
		input_label: ["input.label"]
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_error", input.error, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)));
});

// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(message) {
	throw new Error(message);
}
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/panel.marko_2*content",
	"__tests__/tags/panel.marko_1*content"
]]];
_shells({
	"__tests__/tags/panel.marko_2*content": "__tests__/tags/panel.marko_2*content;D ;<p> </p>",
	"__tests__/tags/panel.marko_1*content": [[
		[],
		[],
		["#childScope/0>", $setup$2]
	]],
	"__tests__/tags/panel.marko": [$setup$1, ";b%;<!><!><!>"]
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 0), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_content = _write_guard($scope0_reason, 1), $cg__input_content = _client_guard($scope0_reason, 1), $cg__input_error = _client_guard($scope0_reason, 2), $wg__input_error = _write_guard($scope0_reason, 2), $wi__input_error = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_content__closures = new Set();
	const $input_error__closures = new Set();
	const Message = { content: _content("__tests__/tags/panel.marko_3*content", ({ text }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason(), $wg__text = _write_guard($scope3_reason, 0);
		_html(`<em>${_text_mark($scope3_id, "#text/0", text, $wg__text, $scope3_reason, 0)}</em>`);
		_script($scope3_id, "__tests__/tags/panel.marko_3_text#3", $wg__text, 1);
		_scope($scope3_id, { text }, "__tests__/tags/panel.marko", "4:2", { text: "4:19" }) || _patch_write($scope3_id, "PatchMarkedWrite:text", text);
	}, $scope0_id) };
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.error ? boom(input.error) : "ok", $wg__input_error, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/tags/panel.marko_2_input_error#0:5/subscribe", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_error__closures, _scope($scope2_id, { _: $wi__input_error && _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "12:2"), $cg__input_error && "__tests__/tags/panel.marko_2_input_error#0:5/subscribe", $wg__input_error);
		$wg__input_error || _resume_branch($scope2_id);
	}, void 0, (err) => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_set_scope_reason(16 | ((2 | $uf__input_label) << 1 | $uf__input_label << 5));
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		rows_default({
			error: err,
			label: input.label
		});
		_patch_child_end();
		const $childScope2 = _peek_scope_id($scope1_id, "#childScope/1", 1);
		Message.content({ text: String(err) });
		_patch_child_end();
		_dynamic_tag($scope1_id, "#text/2", input.content, {}, 18, 0, 0, $wg__input_content, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/tags/panel.marko_1_input_label#0:3/subscribe", $cg__input_label);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/panel.marko_1_input_content#0:4/subscribe", $cg__input_content);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_content__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope),
			"#childScope/1": _existing_scope($childScope2)
		}, "__tests__/tags/panel.marko", "14:4"), $cg__input_label && "__tests__/tags/panel.marko_1_input_label#0:3/subscribe", $wg__input_content), $cg__input_content && "__tests__/tags/panel.marko_1_input_content#0:4/subscribe", $wg__input_content);
		$wg__input_content || _resume_branch($scope1_id);
	}, 0, "__tests__/tags/panel.marko_1*content", "__tests__/tags/panel.marko_2*content");
	_scope($scope0_id, {
		input_label: input.label,
		input_content: input.content,
		"ClosureScopes:input_label/6": _write_if($scope0_reason, 0) && $input_label__closures,
		"ClosureScopes:input_content/7": _write_if($scope0_reason, 1) && $input_content__closures,
		"ClosureScopes:input_error/8": $wi__input_error && _unfilled_if($scope0_reason, 2) && $input_error__closures
	}, "__tests__/tags/panel.marko", 0, {
		input_label: ["input.label"],
		input_content: ["input.content"]
	}) || (_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko_0_input_label#3/subscribers", "input_label"), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko_0_input_content#4/subscribers", "input_content"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/1>", $setup$1]
];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content __tests__/template.marko_1_label#0:5/subscribe",
	"__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $label__closures = new Set();
	let label = "label";
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(2 | _updates_from($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	panel_default({
		label,
		error: input.error,
		content: _content_resume("__tests__/template.marko_1*content", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<i>${_text_mark($scope1_id, "#text/0", label)}</i>`);
			_script($scope1_id, "__tests__/template.marko_1_label#0:5");
			_subscribe($label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), "__tests__/template.marko_1_label#0:5/subscribe");
		}, $scope0_id)
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_label#5/fill", label);
	_scope($scope0_id, {
		label,
		"ClosureScopes:label/6": $label__closures,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { label: "1:6" });
}, 1);
