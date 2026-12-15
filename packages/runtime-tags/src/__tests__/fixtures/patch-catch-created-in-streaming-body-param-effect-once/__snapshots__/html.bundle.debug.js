// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(error) {
	throw error;
}
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/panel.marko_1*content",
	"",
	"__tests__/tags/panel.marko_5*content"
]]];
_shells({
	"__tests__/tags/panel.marko_4*content": "__tests__/tags/panel.marko_4*content;D ;<p> </p>",
	"__tests__/tags/panel.marko_3*content": "__tests__/tags/panel.marko_3*content",
	"__tests__/tags/panel.marko_2*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/tags/panel.marko_4*content",
		"__tests__/tags/panel.marko_3*content"
	]]], ";b%;<!><!><!>"],
	"__tests__/tags/panel.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/tags/panel.marko_2*content"]]], ";b%;<!><!><!>"],
	"__tests__/tags/panel.marko": [$setup$1, ";b%;<!><!><!>"]
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 2), $cg__input_error = _client_guard($scope0_reason, 3), $wg__input_promise__OR__input_error = _write_guard($scope0_reason, 0), $cg__input_promise = _client_guard($scope0_reason, 1), $ui__input_promise__OR__input_error2 = _unfilled_if($scope0_reason, 0), $wi__input_promise = _write_if($scope0_reason, 1), $wi__input_error = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_error__closures = new Set();
	const $input_promise__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.promise, (value) => {
			const $scope2_id = _scope_id(), $ui__input_promise__OR__input_error = _unfilled_if($scope0_reason, 0);
			const $await_content__value__closures = new Set();
			_filled_guard($scope0_reason, 1) && _unfilled_if($scope0_reason, 3) && _patch_write($scope2_id, "PatchMarkedWrite:value", value, !_server_guard($scope0_reason, 1));
			_try($scope2_id, "#text/0", () => {
				const $scope4_reason = _scope_reason();
				const $scope4_id = _scope_id();
				_html(`<p>${_text_mark($scope4_id, "#text/0", input.error ? boom(input.error) : value, $wg__input_promise__OR__input_error, $scope0_reason, 0)}</p>`);
				_unfilled_if($scope0_reason, 3) && $cg__input_error && _patch_subscribe($scope4_id, "__tests__/tags/panel.marko_4_input_error#0:5/subscribe");
				_unfilled_if($scope0_reason, 1) && $cg__input_promise && _patch_subscribe($scope4_id, "__tests__/tags/panel.marko_4_value#2:2/subscribe");
				_patch_render($scope4_id, "__tests__/tags/panel.marko_4_input_error#0:5_value#2:2/setup", ((_filled_guard($scope0_reason, 3) ? " ^^^input_error" : "") + (_filled_guard($scope0_reason, 1) ? " ^value" : "")).slice(1), $scope0_reason, 0);
				_subscribe(_unfilled_if($scope0_reason, 1) && $await_content__value__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_error__closures, _scope($scope4_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope2_id) }, "__tests__/tags/panel.marko", "6:6"), $cg__input_error && "__tests__/tags/panel.marko_4_input_error#0:5/subscribe", $wg__input_promise__OR__input_error), $cg__input_promise && "__tests__/tags/panel.marko_4_value#2:2/subscribe", $wg__input_promise__OR__input_error);
				$wg__input_promise__OR__input_error || _resume_branch($scope4_id);
			}, void 0, () => {
				const $scope3_reason = _scope_reason();
				const $scope3_id = _scope_id();
				_html(`<em>${_text_mark($scope3_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 2)}</em>`);
				_script($scope3_id, "__tests__/tags/panel.marko_3_input_label#0:4", $wg__input_label, _filled_guard($scope0_reason, 2));
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "__tests__/tags/panel.marko_3_input_label#0:4/subscribe", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/tags/panel.marko", "8:8"), $cg__input_label && "__tests__/tags/panel.marko_3_input_label#0:4/subscribe", $wg__input_label);
				$wg__input_label || _resume_branch($scope3_id);
			}, 0, "__tests__/tags/panel.marko_3*content", "__tests__/tags/panel.marko_4*content");
			_scope($scope2_id, {
				value: $wi__input_error && $ui__input_promise__OR__input_error && value,
				"ClosureScopes:value/9": $wi__input_promise && $ui__input_promise__OR__input_error && $await_content__value__closures
			}, "__tests__/tags/panel.marko", "5:4", { value: "5:10" });
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/panel.marko_1_input_promise#0:3/subscribe", 1);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "4:2"), $cg__input_promise && "__tests__/tags/panel.marko_1_input_promise#0:3/subscribe", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_html("loading");
	}, void 0, "__tests__/tags/panel.marko_5*content");
	_scope($scope0_id, {
		input_label: input.label,
		input_error: $wi__input_promise && $ui__input_promise__OR__input_error2 && input.error,
		"ClosureScopes:input_label/7": _write_if($scope0_reason, 2) && $input_label__closures,
		"ClosureScopes:input_error/8": $wi__input_error && $ui__input_promise__OR__input_error2 && $input_error__closures,
		"ClosureScopes:input_promise/6": $wi__input_promise && $ui__input_promise__OR__input_error2 && $input_promise__closures
	}, "__tests__/tags/panel.marko", 0, {
		input_label: ["input.label"],
		input_error: ["input.error"]
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko_0_input_label#4/subscribers", "input_label"), _filled_guard($scope0_reason, 3) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_error", input.error, !_server_guard($scope0_reason, 3)));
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
	_set_scope_reason(32 | (_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 2) << 3 | _updates_from($scope0_reason, 1) << 7));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	panel_default({
		label,
		error: input.error,
		promise: input.promise
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_label#6/fill", label);
	_scope($scope0_id, {
		label,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { label: "1:6" });
}, 1);
