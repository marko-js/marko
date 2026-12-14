// tags/panel.marko
const $template$1 = "<!><!><!><!>";
const $walks$1 = "b%b%c";
function boom(message) {
	throw new Error(message);
}
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/panel.marko_2*content",
	"__tests__/tags/panel.marko_1*content"
]]];
_shells({
	"__tests__/tags/panel.marko_5*content": "__tests__/tags/panel.marko_5*content;D ;<p> </p>",
	"__tests__/tags/panel.marko_4*content": "__tests__/tags/panel.marko_4*content !__tests__/tags/panel.marko_4",
	"__tests__/tags/panel.marko_2*content": "__tests__/tags/panel.marko_2*content;D ;<p> </p>",
	"__tests__/tags/panel.marko_1*content": "__tests__/tags/panel.marko_1*content",
	"__tests__/tags/panel.marko": [$setup$1, ";b%b%;<!><!><!><!>"],
	"__tests__/tags/panel.marko_3*shell": [[[[
		"PatchTryBody:#text/0",
		"__tests__/tags/panel.marko_5*content",
		"__tests__/tags/panel.marko_4*content"
	]]], ";b%;<!><!><!>"]
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $cg__input_failA = _client_guard($scope0_reason, 2), $wg__input_failA = _write_guard($scope0_reason, 2), $cg__input_failB = _client_guard($scope0_reason, 4), $wg__input_failB = _write_guard($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 3), $ui__input_failB = _unfilled_if($scope0_reason, 4), $wi__input_label = _write_if($scope0_reason, 1), $wi__input_failA = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_failA__closures = new Set();
	let $input_failB__closures;
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.failA ? boom("a") : "ok", $wg__input_failA, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/tags/panel.marko_2_input_failA#0:5/subscribe", $cg__input_failA);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_failA__closures, _scope($scope2_id, { _: $wi__input_failA && _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "4:2"), $cg__input_failA && "__tests__/tags/panel.marko_2_input_failA#0:5/subscribe", $wg__input_failA);
		$wg__input_failA || _resume_branch($scope2_id);
	}, void 0, () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<i>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 1)}</i>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/panel.marko_1_input_label#0:4/subscribe", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "6:4"), $cg__input_label && "__tests__/tags/panel.marko_1_input_label#0:4/subscribe", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, 0, "__tests__/tags/panel.marko_1*content", "__tests__/tags/panel.marko_2*content");
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			$input_failB__closures ||= new Set();
			_try($scope3_id, "#text/0", () => {
				const $scope5_reason = _scope_reason();
				const $scope5_id = _scope_id();
				_html(`<p>${_text_mark($scope5_id, "#text/0", input.failB ? boom("b") : "ok", $wg__input_failB, $scope0_reason, 4)}</p>`);
				_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope5_id, "__tests__/tags/panel.marko_5_input_failB#0:7/subscribe", $cg__input_failB);
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_failB__closures, _scope($scope5_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope3_id) }, "__tests__/tags/panel.marko", "11:4"), $cg__input_failB && "__tests__/tags/panel.marko_5_input_failB#0:7/subscribe", $wg__input_failB);
				$wg__input_failB || _resume_branch($scope5_id);
			}, void 0, () => {
				const $scope4_reason = _scope_reason();
				const $scope4_id = _scope_id();
				let q = input.label;
				_html(`<button class=q>${_text_mark($scope4_id, "#text/1", q)}</button>${_el_mark($scope4_id, "#button/0")}<em>${_text_mark($scope4_id, "#text/2", input.label, $wg__input_label, $scope0_reason, 1)}</em>`);
				_script($scope4_id, "__tests__/tags/panel.marko_4_q#3");
				_script($scope4_id, "__tests__/tags/panel.marko_4");
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope4_id, "__tests__/tags/panel.marko_4_input_label#0:4/subscribe", $cg__input_label);
				_filled_guard($scope0_reason, 1) && _patch_let($scope4_id, "__tests__/tags/panel.marko_4_q#3/fill", q);
				_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope4_id, {
					q,
					_: _scope_with_id($scope3_id),
					"ClosureSignalIndex:input_label/8": $wi__input_label && 1
				}, "__tests__/tags/panel.marko", "13:6", { q: "14:12" }), $cg__input_label && "__tests__/tags/panel.marko_4_input_label#0:4/subscribe");
			}, 0, "__tests__/tags/panel.marko_4*content", "__tests__/tags/panel.marko_5*content");
			_scope($scope3_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "10:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["__tests__/tags/panel.marko_3*shell"], $scope0_reason, 3);
	_scope($scope0_id, {
		input_label: input.label,
		input_failB: _write_if($scope0_reason, 3) && ($ui__input_show || $ui__input_failB) && input.failB,
		"ClosureScopes:input_label/8": $wi__input_label && $input_label__closures,
		"ClosureScopes:input_failA/9": $wi__input_failA && _unfilled_if($scope0_reason, 2) && $input_failA__closures,
		"ClosureScopes:input_failB/10": _write_if($scope0_reason, 4) && ($ui__input_failB || $ui__input_show) && $input_failB__closures
	}, "__tests__/tags/panel.marko", 0, {
		input_label: ["input.label"],
		input_failB: ["input.failB"]
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko_0_input_label#4/subscribers", "input_label"), _filled_guard($scope0_reason, 4) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_failB", input.failB, !_server_guard($scope0_reason, 4)) && _client_guard($scope0_reason, 3) && _patch_subscribers($scope0_id, "__tests__/tags/panel.marko_0_input_failB#7/subscribers", "input_failB"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)($walks$1)};${((_w0) => `<!>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5 | _updates_from($scope0_reason, 4) << 7 | _updates_from($scope0_reason, 3) << 9);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	panel_default({
		label: input.label,
		failA: input.failA,
		failB: input.failB,
		show: input.show
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
