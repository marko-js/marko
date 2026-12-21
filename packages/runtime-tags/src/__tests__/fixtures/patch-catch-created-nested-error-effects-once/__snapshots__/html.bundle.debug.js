// tags/wrap.marko
const $template$2 = "<div><!></div>";
const $walks$2 = "D%l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;D%;<div><!></div>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {}, "__tests__/tags/wrap.marko", 0);
});

// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(error) {
	throw error;
}
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/panel.marko/shell#9",
	"__tests__/tags/panel.marko/content#2"
]]];
_shells({
	"__tests__/tags/panel.marko/content#6": "__tests__/tags/panel.marko/content#6 !__tests__/tags/panel.marko/effect/message#7",
	"__tests__/tags/panel.marko/content#2": [[
		[],
		[],
		["#childScope/2>", $setup$2]
	]],
	"__tests__/tags/panel.marko/shell#9": "__tests__/tags/panel.marko/shell#9;D ;<p> </p>",
	"__tests__/tags/panel.marko": [$setup$1, ";b%;<!><!><!>"],
	"__tests__/tags/panel.marko/shell#11": "__tests__/tags/panel.marko/shell#11 !__tests__/tags/panel.marko/effect/message#3;D ;<i> </i>",
	"__tests__/tags/panel.marko/shell#13": "__tests__/tags/panel.marko/shell#13 !__tests__/tags/panel.marko/effect/text#4;D ;<u> </u>"
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_error__OR__input_label = _unfilled_if($scope0_reason, 0), $cg__input_error = _client_guard($scope0_reason, 1), $wg__input_error__OR__input_label = _write_guard($scope0_reason, 0), $cg__input_label = _client_guard($scope0_reason, 2), $wi__input_error = _write_if($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_error__closures = new Set();
	const $input_label__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.error ? boom(input.error) : input.label, $wg__input_error__OR__input_label, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 1) && $cg__input_error && _patch_subscribe($scope1_id, "__tests__/tags/panel.marko/subscribe/input_error#0");
		_unfilled_if($scope0_reason, 2) && $cg__input_label && _patch_subscribe($scope1_id, "__tests__/tags/panel.marko/subscribe/input_label#1");
		_patch_render($scope1_id, "__tests__/tags/panel.marko/setup/input_error+input_label#10", ((_filled_guard($scope0_reason, 1) ? " ^input_error" : "") + (_filled_guard($scope0_reason, 2) ? " ^input_label" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_error__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "4:2"), $cg__input_error && "__tests__/tags/panel.marko/subscribe/input_error#0", $wg__input_error__OR__input_label), $cg__input_label && "__tests__/tags/panel.marko/subscribe/input_label#1", $wg__input_error__OR__input_label);
		$wg__input_error__OR__input_label || _resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason(), $wi__err_message = _write_if($scope2_reason, 0);
		const $scope2_id = _scope_id();
		const $catch_content__message__closures = new Set();
		const message = err.message;
		_patch_write($scope2_id, "PatchMarkedWrite:message", message);
		_if(() => {
			if (message) {
				const $scope3_id = _scope_id();
				_html(`<i>${_text_mark($scope3_id, "#text/0", message, 1, 4, 0)}</i>`);
				_script($scope3_id, "__tests__/tags/panel.marko/effect/message#3");
				_scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/tags/panel.marko", "8:6");
				return 0;
			}
		}, $scope2_id, "#text/0", 1, _write_guard($scope2_reason, 0), 1, 0, 0, ["__tests__/tags/panel.marko/shell#11"]);
		_for_of([1, 2], (item) => {
			const $scope4_id = _scope_id();
			const text = `${item}:${message}`;
			_patch_write($scope4_id, "PatchMarkedWrite:text", text);
			_html(`<u>${_text_mark($scope4_id, "#text/0", text, 1, 4, 0)}</u>`);
			_script($scope4_id, "__tests__/tags/panel.marko/effect/text#4");
			_script($scope4_id, "__tests__/tags/panel.marko/effect/message+item#5");
			_patch_write($scope4_id, "PatchWrite:item", item, 1);
			_patch_render($scope4_id, "__tests__/tags/panel.marko/setup/message+item#15", "^message");
			_scope($scope4_id, {
				item,
				text,
				_: _scope_with_id($scope2_id)
			}, "__tests__/tags/panel.marko", "16:6", {
				item: "16:10",
				text: "17:14"
			});
		}, 0, $scope2_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/tags/panel.marko/shell#13", 0, 0);
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope2_id, "#childScope/2", 0);
		wrap_default({ content: _content("__tests__/tags/panel.marko/content#6", () => {
			const $scope5_reason = _scope_reason();
			const $scope5_id = _scope_id();
			_html(`<s>${_text_mark($scope5_id, "#text/0", message, 1, 4, 0)}</s>`);
			_script($scope5_id, "__tests__/tags/panel.marko/effect/message#7");
			_subscribe(_unfilled_if() && $wi__err_message && $catch_content__message__closures, _scope($scope5_id, { _: _scope_with_id($scope2_id) }, "__tests__/tags/panel.marko", "30:6"), "__tests__/tags/panel.marko/subscribe/message#8");
		}, $scope2_id, 0) });
		_patch_child_end();
		_scope($scope2_id, {
			message,
			"ClosureScopes:message/7": $wi__err_message && $catch_content__message__closures,
			"#childScope/2": _existing_scope($childScope)
		}, "__tests__/tags/panel.marko", "6:4", { message: "7:12" });
	}, 0, "__tests__/tags/panel.marko/content#2", "__tests__/tags/panel.marko/shell#9");
	_scope($scope0_id, {
		input_error: $wi__input_label && $ui__input_error__OR__input_label && input.error,
		input_label: $wi__input_error && $ui__input_error__OR__input_label && input.label,
		"ClosureScopes:input_error/5": $wi__input_error && $ui__input_error__OR__input_label && $input_error__closures,
		"ClosureScopes:input_label/6": $wi__input_label && $ui__input_error__OR__input_label && $input_label__closures
	}, "__tests__/tags/panel.marko", 0, {
		input_error: ["input.error"],
		input_label: ["input.label"]
	}) || (_filled_guard($scope0_reason, 1) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_error", input.error, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let label = "label";
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(38 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	panel_default({
		label,
		error: input.error
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/label#1", label);
	_scope($scope0_id, {
		label,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { label: "1:6" });
}, 1);
