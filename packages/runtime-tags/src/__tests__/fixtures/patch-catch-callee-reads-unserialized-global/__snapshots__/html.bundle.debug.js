// tags/global-label.marko
const $template$2 = "<i> </i>";
const $walks$2 = "D l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/global-label.marko": "__tests__/tags/global-label.marko;D ;<i> </i>" });
var global_label_default = _template("__tests__/tags/global-label.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$2 = $global();
	_html(`<i>${_text_mark($scope0_id, "#text/0", $global$2.label, 1, 4, 0)}</i>`);
	_fill_global_subscribe("__tests__/tags/global-label.marko_0_$global_label#4", $scope0_id);
	_scope($scope0_id, {}, "__tests__/tags/global-label.marko", 0);
});

// tags/other-label.marko
const $template$1 = "<u>other</u>";
const $walks$1 = "b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/other-label.marko": "__tests__/tags/other-label.marko,<u>other</u>" });
var other_label_default = _template("__tests__/tags/other-label.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<u>other</u>");
});

// template.marko
const $template = "<!><!><!><!><!><!>";
const $walks = "b%b%b%b%c";
function boom() {
	throw new Error("boom");
}
const $setup = [[
	[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_1*content",
		"__tests__/template.marko_9*content"
	],
	[
		"PatchTryBody:#text/1",
		"__tests__/template.marko_2*content",
		"__tests__/template.marko_8*content"
	],
	[
		"PatchTryBody:#text/2",
		"__tests__/template.marko_4*content",
		"__tests__/template.marko_3*content"
	],
	[
		"PatchTryBody:#text/3",
		"__tests__/template.marko_6*content",
		"__tests__/template.marko_5*content"
	]
]];
_shells({
	"__tests__/template.marko_9*content": [[
		[],
		[],
		["#childScope/0>", $setup$2]
	]],
	"__tests__/template.marko_8*content": "__tests__/template.marko_8*content",
	"__tests__/template.marko_6*content": "__tests__/template.marko_6*content;D ;<p> </p>",
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content",
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content;D ;<p> </p>",
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D ;<p> </p>",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;D ;<p> </p>",
	"__tests__/template.marko": [$setup, ";b%b%b%b%;<!><!><!><!><!><!>"],
	"__tests__/template.marko_10*shell": "__tests__/template.marko_10*shell;D ;<b> </b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_fail = _client_guard($scope0_reason, 0), $wg__input_fail = _write_guard($scope0_reason, 0), $wi__input_fail = _write_if($scope0_reason, 0), $cg__input_other = _client_guard($scope0_reason, 1), $wg__input_other = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_fail__closures = new Set();
	const $input_other__closures = new Set();
	const $global$1 = $global();
	const Label = { content: _content("__tests__/template.marko_7*content", () => {
		const $scope7_id = _scope_id();
		const $scope7_reason = _scope_reason();
		_html(`<s>${_text_mark($scope7_id, "#text/0", $global$1.label, 1, 4, 0)}</s>`);
		_fill_global_subscribe("__tests__/template.marko_7_$global_label#0:7", $scope7_id);
		_scope($scope7_id, {}, "__tests__/template.marko", "6:2");
	}, $scope0_id) };
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.fail ? boom() : "ok", $wg__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_fail#0:6/subscribe", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_fail__closures, _scope($scope1_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:2"), $cg__input_fail && "__tests__/template.marko_1_input_fail#0:6/subscribe", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		const $scope9_id = _scope_id();
		const $childScope = _peek_scope_id($scope9_id, "#childScope/0", 0);
		global_label_default({});
		_patch_child_end();
		_scope($scope9_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "9:4");
	}, 0, "__tests__/template.marko_9*content", "__tests__/template.marko_1*content");
	_try($scope0_id, "#text/1", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.fail ? boom() : "ok", $wg__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_fail#0:6/subscribe", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_fail__closures, _scope($scope2_id, {
			_: $wi__input_fail && _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_fail/8": $wi__input_fail && 1
		}, "__tests__/template.marko", "11:2"), $cg__input_fail && "__tests__/template.marko_2_input_fail#0:6/subscribe", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope2_id);
	}, void 0, () => {
		_scope_reason();
		const $scope8_id = _scope_id();
		const $childScope2 = _peek_scope_id($scope8_id, "#childScope/0", 1);
		Label.content({});
		_patch_child_end();
		_scope($scope8_id, { "#childScope/0": _existing_scope($childScope2) }, "__tests__/template.marko", "13:4");
	}, 0, "__tests__/template.marko_8*content", "__tests__/template.marko_2*content");
	_try($scope0_id, "#text/2", () => {
		const $scope4_reason = _scope_reason();
		const $scope4_id = _scope_id();
		_html(`<p>${_text_mark($scope4_id, "#text/0", input.fail ? boom() : "ok", $wg__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope4_id, "__tests__/template.marko_4_input_fail#0:6/subscribe", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_fail__closures, _scope($scope4_id, {
			_: $wi__input_fail && _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_fail/8": $wi__input_fail && 3
		}, "__tests__/template.marko", "15:2"), $cg__input_fail && "__tests__/template.marko_4_input_fail#0:6/subscribe", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope4_id);
	}, void 0, () => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_if(() => {
			if (input.fail) {
				const $scope10_id = _scope_id();
				_html(`<b>${_text_mark($scope10_id, "#text/0", $global$1.label, 1, 4, 0)}</b>`);
				_fill_global_subscribe("__tests__/template.marko_10_$global_label#0:7", $scope10_id);
				_scope($scope10_id, {}, "__tests__/template.marko", "17:12");
				return 0;
			}
		}, $scope3_id, "#text/0", 1, $wg__input_fail, 1, 0, 0, ["__tests__/template.marko_10*shell"], $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_fail#0:6/subscribe", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_fail__closures, _scope($scope3_id, {
			_: _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_fail/8": $wi__input_fail && 2
		}, "__tests__/template.marko", "17:4"), $cg__input_fail && "__tests__/template.marko_3_input_fail#0:6/subscribe", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope3_id);
	}, 0, "__tests__/template.marko_3*content", "__tests__/template.marko_4*content");
	_try($scope0_id, "#text/3", () => {
		const $scope6_reason = _scope_reason();
		const $scope6_id = _scope_id();
		_html(`<p>${_text_mark($scope6_id, "#text/0", input.fail ? boom() : "ok", $wg__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope6_id, "__tests__/template.marko_6_input_fail#0:6/subscribe", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_fail__closures, _scope($scope6_id, {
			_: $wi__input_fail && _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_fail/8": $wi__input_fail && 4
		}, "__tests__/template.marko", "19:2"), $cg__input_fail && "__tests__/template.marko_6_input_fail#0:6/subscribe", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope6_id);
	}, void 0, () => {
		const $scope5_reason = _scope_reason();
		const $scope5_id = _scope_id();
		_dynamic_tag($scope5_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.other ? other_label_default : global_label_default, {}, 22, 0, 0, $wg__input_other, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope5_id, "__tests__/template.marko_5_input_other#0:7/subscribe", $cg__input_other);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_other__closures, _scope($scope5_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "21:4"), $cg__input_other && "__tests__/template.marko_5_input_other#0:7/subscribe", $wg__input_other);
		$wg__input_other || _resume_branch($scope5_id);
	}, 0, "__tests__/template.marko_5*content", "__tests__/template.marko_6*content");
	_scope($scope0_id, {
		input_fail: input.fail,
		input_other: input.other,
		"ClosureScopes:input_fail/8": $wi__input_fail && $input_fail__closures,
		"ClosureScopes:input_other/9": _write_if($scope0_reason, 1) && $input_other__closures
	}, "__tests__/template.marko", 0, {
		input_fail: ["input.fail"],
		input_other: ["input.other"]
	}) || (_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_fail", input.fail, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_fail#6/subscribers", "input_fail"), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_other", input.other, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_other#7/subscribers", "input_other"));
}, 1);
