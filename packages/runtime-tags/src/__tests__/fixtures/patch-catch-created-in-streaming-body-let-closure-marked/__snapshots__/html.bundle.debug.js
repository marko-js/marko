// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content"
], [
	"PatchTryBody:#text/1",
	"__tests__/template.marko_3*content",
	"",
	"__tests__/template.marko_7*content"
]]];
_shells({
	"__tests__/template.marko_6*content": "__tests__/template.marko_6*content;D ;<p> </p>",
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content !__tests__/template.marko_5",
	"__tests__/template.marko_4*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_6*content",
		"__tests__/template.marko_5*content"
	]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_3*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_4*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D ;<p> </p>",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": [$setup, ";b%b%;<!><!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0), $cg__input_failA = _client_guard($scope0_reason, 1), $wg__input_failA = _write_guard($scope0_reason, 1), $cg__input_failB = _client_guard($scope0_reason, 3), $wg__input_failB = _write_guard($scope0_reason, 3), $wi__input_label = _write_if($scope0_reason, 0), $wi__input_failA = _write_if($scope0_reason, 1), $wi__input_failB = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_failA__closures = new Set();
	const $input_failB__closures = new Set();
	const $input_promise__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.failA ? boom("a") : "ok", $wg__input_failA, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_failA#0:5/subscribe", $cg__input_failA);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_failA__closures, _scope($scope2_id, { _: $wi__input_failA && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), $cg__input_failA && "__tests__/template.marko_2_input_failA#0:5/subscribe", $wg__input_failA);
		$wg__input_failA || _resume_branch($scope2_id);
	}, void 0, () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<i>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 0)}</i>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_label#0:4/subscribe", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:4"), $cg__input_label && "__tests__/template.marko_1_input_label#0:4/subscribe", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, 0, "__tests__/template.marko_1*content", "__tests__/template.marko_2*content");
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_await($scope3_id, "#text/0", input.promise, (v) => {
			const $scope4_id = _scope_id();
			_try($scope4_id, "#text/0", () => {
				const $scope6_reason = _scope_reason();
				const $scope6_id = _scope_id();
				_html(`<p>${_text_mark($scope6_id, "#text/0", input.failB ? boom("b") : "ok", $wg__input_failB, $scope0_reason, 3)}</p>`);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope6_id, "__tests__/template.marko_6_input_failB#0:7/subscribe", $cg__input_failB);
				_subscribe(_unfilled_if($scope0_reason, 3) && $input_failB__closures, _scope($scope6_id, { _: $wi__input_failB && _scope_with_id($scope4_id) }, "__tests__/template.marko", "12:6"), $cg__input_failB && "__tests__/template.marko_6_input_failB#0:7/subscribe", $wg__input_failB);
				$wg__input_failB || _resume_branch($scope6_id);
			}, void 0, () => {
				const $scope5_reason = _scope_reason();
				const $scope5_id = _scope_id();
				let q = input.label;
				_html(`<button class=q>${_text_mark($scope5_id, "#text/1", q)}</button>${_el_mark($scope5_id, "#button/0")}<em>${_text_mark($scope5_id, "#text/2", input.label, $wg__input_label, $scope0_reason, 0)}</em>`);
				_script($scope5_id, "__tests__/template.marko_5_q#3");
				_script($scope5_id, "__tests__/template.marko_5");
				_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope5_id, "__tests__/template.marko_5_input_label#0:4/subscribe", $cg__input_label);
				_filled_guard($scope0_reason, 0) && _patch_let($scope5_id, "__tests__/template.marko_5_q#3/fill", q);
				_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope5_id, {
					q,
					_: _scope_with_id($scope4_id),
					"ClosureSignalIndex:input_label/8": $wi__input_label && 1
				}, "__tests__/template.marko", "14:8", { q: "15:14" }), $cg__input_label && "__tests__/template.marko_5_input_label#0:4/subscribe");
			}, 0, "__tests__/template.marko_5*content", "__tests__/template.marko_6*content");
			_scope($scope4_id, {}, "__tests__/template.marko", "11:4");
		}, 1, 0, 1, 0, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_promise#0:6/subscribe", 1);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_promise__closures, _scope($scope3_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "10:2"), _client_guard($scope0_reason, 2) && "__tests__/template.marko_3_input_promise#0:6/subscribe", 0);
		_resume_branch($scope3_id);
	}, () => {
		_scope_reason();
		const $scope7_id = _scope_id();
		_html("loading");
	}, void 0, "__tests__/template.marko_7*content");
	_scope($scope0_id, {
		input_label: input.label,
		"ClosureScopes:input_label/8": $wi__input_label && $input_label__closures,
		"ClosureScopes:input_failA/9": $wi__input_failA && _unfilled_if($scope0_reason, 1) && $input_failA__closures,
		"ClosureScopes:input_failB/11": $wi__input_failB && _unfilled_if($scope0_reason, 3) && $input_failB__closures,
		"ClosureScopes:input_promise/10": _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_promise__closures
	}, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#4/subscribers", "input_label");
}, 1);
