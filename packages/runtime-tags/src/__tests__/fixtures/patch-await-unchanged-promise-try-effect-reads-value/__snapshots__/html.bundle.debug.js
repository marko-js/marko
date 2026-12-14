// tags/rows.marko
const $template$1 = "<p> </p><!><!>";
const $walks$1 = "D l%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/rows.marko_7*content": "__tests__/tags/rows.marko_7*content",
	"__tests__/tags/rows.marko_6*content": "__tests__/tags/rows.marko_6*content",
	"__tests__/tags/rows.marko_5*content": "__tests__/tags/rows.marko_5*content,",
	"__tests__/tags/rows.marko_4*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/tags/rows.marko_5*content",
		"__tests__/tags/rows.marko_6*content"
	]]], ";b%;<!><!><!>"],
	"__tests__/tags/rows.marko_3*content": "__tests__/tags/rows.marko_3*content,",
	"__tests__/tags/rows.marko_2*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/tags/rows.marko_3*content",
		"__tests__/tags/rows.marko_7*content"
	]]], ";b%;<!><!><!>"],
	"__tests__/tags/rows.marko": "__tests__/tags/rows.marko;D l%;<p> </p><!><!>",
	"__tests__/tags/rows.marko_1*shell": [[[["PatchAwaitBody:#text/1", "__tests__/tags/rows.marko_2*content"], ["PatchAwaitBody:#text/0", "__tests__/tags/rows.marko_4*content"]]], ";b%b%;<!><!><!><!>"]
});
var rows_default = _template("__tests__/tags/rows.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 1), $sg__input_promise = _server_guard($scope0_reason, 2), $wi__input_promise = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	_html(`<p>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.promise, (value) => {
			const $scope4_id = _scope_id();
			const $await_content2__value__closures = new Set();
			_filled_guard($scope0_reason, 2) && _patch_write($scope4_id, "PatchMarkedWrite:value", value, !$sg__input_promise);
			_try($scope4_id, "#text/0", () => {
				_scope_reason();
				const $scope5_id = _scope_id();
				_script($scope5_id, "__tests__/tags/rows.marko_5_value#4:2", 0, _filled_guard($scope0_reason, 2));
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope5_id, "__tests__/tags/rows.marko_5_value#4:2/subscribe", $cg__input_promise);
				_subscribe(_unfilled_if($scope0_reason, 2) && $await_content2__value__closures, _scope($scope5_id, { _: _scope_with_id($scope4_id) }, "__tests__/tags/rows.marko", "4:6"), $cg__input_promise && "__tests__/tags/rows.marko_5_value#4:2/subscribe", 0);
				_resume_branch($scope5_id);
			}, void 0, () => {
				_scope_reason();
				const $scope6_id = _scope_id();
				_html("failed");
			}, 0, "__tests__/tags/rows.marko_6*content", "__tests__/tags/rows.marko_5*content");
			_scope($scope4_id, {
				value,
				"ClosureScopes:value/8": $wi__input_promise && $await_content2__value__closures
			}, "__tests__/tags/rows.marko", "3:4", { value: "3:10" });
		}, 1, 0, 0, 0, $scope0_reason, 2);
		_await($scope1_id, "#text/1", input.promise, (value) => {
			const $scope2_id = _scope_id();
			const $await_content__value__closures = new Set();
			_filled_guard($scope0_reason, 2) && _patch_write($scope2_id, "PatchMarkedWrite:value", value, !$sg__input_promise);
			_try($scope2_id, "#text/0", () => {
				_scope_reason();
				const $scope3_id = _scope_id(), $fg__input_label = _filled_guard($scope0_reason, 1), $fg__input_promise = _filled_guard($scope0_reason, 2);
				_unfilled_if($scope0_reason, 1) && $cg__input_label && _patch_subscribe($scope3_id, "__tests__/tags/rows.marko_3_input_label#0:4/subscribe");
				_unfilled_if($scope0_reason, 2) && $cg__input_promise && _patch_subscribe($scope3_id, "__tests__/tags/rows.marko_3_value#2:2/subscribe");
				_script($scope3_id, "__tests__/tags/rows.marko_3_input_label#0:4_value#2:2", 0, ($fg__input_label || $fg__input_promise) && ($cg__input_label || $cg__input_promise ? 2 : 1), (($fg__input_label ? " ^^^input_label" : "") + ($fg__input_promise ? " ^value" : "")).slice(1), "__tests__/tags/rows.marko_3_input_label#0:4_value#2:2/setup", $scope0_reason, 0);
				_subscribe(_unfilled_if($scope0_reason, 2) && $await_content__value__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/tags/rows.marko", "12:6"), $cg__input_label && "__tests__/tags/rows.marko_3_input_label#0:4/subscribe", 0), $cg__input_promise && "__tests__/tags/rows.marko_3_value#2:2/subscribe", 0);
				_resume_branch($scope3_id);
			}, void 0, () => {
				_scope_reason();
				const $scope7_id = _scope_id();
				_html("failed");
			}, 0, "__tests__/tags/rows.marko_7*content", "__tests__/tags/rows.marko_3*content");
			_scope($scope2_id, {
				value,
				"ClosureScopes:value/8": $wi__input_promise && $await_content__value__closures
			}, "__tests__/tags/rows.marko", "11:4", { value: "11:10" });
		}, 1, 0, 0, 0, $scope0_reason, 2);
		$cg__input_promise && _patch_render($scope1_id, "__tests__/tags/rows.marko_1_input_promise#0:5/setup");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/rows.marko", "2:2");
	}, 0, $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/tags/rows.marko_1*shell", 0, 0);
	_scope($scope0_id, {
		input_label: input.label,
		"ClosureScopes:input_label/6": _write_if($scope0_reason, 1) && $input_label__closures
	}, "__tests__/tags/rows.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&b`)($walks$1)};${((_w0) => `${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_label << 1 | $uf__input_label << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	rows_default({
		promise: resolveAfter(1, 1),
		label: input.label
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
