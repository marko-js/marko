// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(error) {
	throw error;
}
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/panel.marko_1*content",
	"__tests__/tags/panel.marko_2*content"
]]];
_shells({
	"__tests__/tags/panel.marko_2*content": "__tests__/tags/panel.marko_2*content #childScope/0> #childScope/1>",
	"__tests__/tags/panel.marko_1*content": "__tests__/tags/panel.marko_1*content;D ;<p> </p>",
	"__tests__/tags/panel.marko": [$setup$1, ";b%;<!><!><!>"],
	"__tests__/tags/panel.marko_4*shell": "__tests__/tags/panel.marko_4*shell;D ;<u> </u>"
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_error = _client_guard($scope0_reason, 0), $wg__input_error = _write_guard($scope0_reason, 0), $wi__input_error = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_error__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.error ? boom(input.error) : "ok", $wg__input_error, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/tags/panel.marko_1_input_error#0:3/subscribe", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_error__closures, _scope($scope1_id, { _: $wi__input_error && _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "4:2"), $cg__input_error && "__tests__/tags/panel.marko_1_input_error#0:3/subscribe", $wg__input_error);
		$wg__input_error || _resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason(), $wi__err_message = _write_if($scope2_reason, 0);
		const $scope2_id = _scope_id();
		const $catch_content__err_message__closures = new Set();
		const Message = { content: _content("__tests__/tags/panel.marko_3*content", ({ text }) => {
			const $scope3_id = _scope_id();
			const $scope3_reason = _scope_reason(), $uf__text = _updates_from($scope3_reason, 0);
			const detail = `${text}: ${err.message}`;
			_html(`<i>${_text_mark($scope3_id, "#text/0", detail, 1, (2 | $uf__text) << 1, 0)}</i>`);
			_for_of([1, 2], (item) => {
				const $scope4_id = _scope_id(), $fg__text = _filled_guard($scope3_reason, 0);
				_html(`<u>${_text_mark($scope4_id, "#text/0", item, 0, 0, 0)}</u>`);
				_patch_write($scope4_id, "PatchWrite:item", item, 1);
				_script($scope4_id, "__tests__/tags/panel.marko_4_text#3:4_item#2", 0, $fg__text, $fg__text && "^text", "__tests__/tags/panel.marko_4_text#3:4_item#2/setup", $scope3_reason, 0);
				_scope($scope4_id, {
					item,
					_: _scope_with_id($scope3_id)
				}, "__tests__/tags/panel.marko", "14:8", { item: "14:12" });
			}, 0, $scope3_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/tags/panel.marko_4*shell", 0, 0);
			_script($scope3_id, "__tests__/tags/panel.marko_3_detail#6", 1, _filled_guard((2 | $uf__text) << 1, 0));
			_subscribe(_unfilled_if((2 | $uf__text) << 1, 0) && $wi__err_message && $catch_content__err_message__closures, _scope($scope3_id, {
				text,
				detail,
				_: ($wi__err_message || _write_if($scope3_reason, 0)) && _scope_with_id($scope2_id)
			}, "__tests__/tags/panel.marko", "7:6", {
				text: "7:23",
				detail: "8:14"
			}), _client_guard((2 | $uf__text) << 1, 0) && "__tests__/tags/panel.marko_3_err_message#2:4/subscribe") || (_filled_guard($scope3_reason, 0) && _patch_write($scope3_id, "PatchMarkedWrite:text", text, !_server_guard($scope3_reason, 0)), _filled_guard((2 | $uf__text) << 1, 0) && _patch_write($scope3_id, "PatchMarkedWrite:detail", detail, !_server_guard((2 | $uf__text) << 1, 0)));
		}, $scope2_id) };
		const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
		Message.content({ text: err.message });
		_patch_child_end();
		_set_scope_reason(0);
		const $childScope2 = _peek_scope_id($scope2_id, "#childScope/1", 1);
		Message.content({ text: "k" });
		_patch_child_end();
		_scope($scope2_id, {
			err_message: _unfilled_if($scope2_reason, 0) && err?.message,
			"ClosureScopes:err_message/5": $wi__err_message && $catch_content__err_message__closures,
			"#childScope/0": _existing_scope($childScope),
			"#childScope/1": _existing_scope($childScope2)
		}, "__tests__/tags/panel.marko", "6:4", { err_message: ["err.message", "6:11"] });
	}, 0, "__tests__/tags/panel.marko_2*content", "__tests__/tags/panel.marko_1*content");
	_scope($scope0_id, { "ClosureScopes:input_error/4": $wi__input_error && _unfilled_if($scope0_reason, 0) && $input_error__closures }, "__tests__/tags/panel.marko", 0);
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
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	panel_default({ error: input.error });
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_label#5/fill", label);
	_scope($scope0_id, {
		label,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { label: "1:6" });
}, 1);
