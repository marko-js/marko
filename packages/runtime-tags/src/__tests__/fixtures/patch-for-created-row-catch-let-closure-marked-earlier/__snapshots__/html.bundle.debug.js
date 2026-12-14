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
]]];
_shells({
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content;D ;<p> </p>",
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content !__tests__/template.marko_4",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D ;<p> </p>",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": [$setup, ";b%b%;<!><!><!><!>"],
	"__tests__/template.marko_3*shell": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_5*content",
		"__tests__/template.marko_4*content"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0), $cg__input_failA = _client_guard($scope0_reason, 1), $wg__input_failA = _write_guard($scope0_reason, 1), $cg__input_ids = _client_guard($scope0_reason, 2), $wg__input_ids = _write_guard($scope0_reason, 2), $wi__input_ids = _write_if($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 0), $wi__input_failA = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_failA__closures = new Set();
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
	_for_of(input.ids, (id) => {
		const $scope3_id = _scope_id();
		const $for_content__id__closures = new Set();
		_try($scope3_id, "#text/0", () => {
			const $scope5_reason = _scope_reason();
			const $scope5_id = _scope_id();
			_html(`<p>${_text_mark($scope5_id, "#text/0", id > 1 ? boom("b") : "ok", $wg__input_ids, $scope0_reason, 2)}</p>`);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope5_id, "__tests__/template.marko_5_id#3:2/subscribe", $cg__input_ids);
			_subscribe(_unfilled_if($scope0_reason, 2) && $for_content__id__closures, _scope($scope5_id, { _: $wi__input_ids && _scope_with_id($scope3_id) }, "__tests__/template.marko", "11:4"), $cg__input_ids && "__tests__/template.marko_5_id#3:2/subscribe", $wg__input_ids);
			$wg__input_ids || _resume_branch($scope5_id);
		}, void 0, () => {
			const $scope4_reason = _scope_reason();
			const $scope4_id = _scope_id();
			let q = input.label;
			_html(`<button class=q>${_text_mark($scope4_id, "#text/1", q)}</button>${_el_mark($scope4_id, "#button/0")}<em>${_text_mark($scope4_id, "#text/2", input.label, $wg__input_label, $scope0_reason, 0)}</em>`);
			_script($scope4_id, "__tests__/template.marko_4_q#3");
			_script($scope4_id, "__tests__/template.marko_4");
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope4_id, "__tests__/template.marko_4_input_label#0:4/subscribe", $cg__input_label);
			_filled_guard($scope0_reason, 0) && _patch_let($scope4_id, "__tests__/template.marko_4_q#3/fill", q);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope4_id, {
				q,
				_: _scope_with_id($scope3_id),
				"ClosureSignalIndex:input_label/7": $wi__input_label && 1
			}, "__tests__/template.marko", "13:6", { q: "14:12" }), $cg__input_label && "__tests__/template.marko_4_input_label#0:4/subscribe");
		}, 0, "__tests__/template.marko_4*content", "__tests__/template.marko_5*content");
		_scope($scope3_id, {
			_: _scope_with_id($scope0_id),
			"ClosureScopes:id/9": $wi__input_ids && _unfilled_if($scope0_reason, 2) && $for_content__id__closures
		}, "__tests__/template.marko", "10:2");
	}, (id) => `${id}`, $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/template.marko_3*shell", $scope0_reason, 2);
	_scope($scope0_id, {
		input_label: input.label,
		"ClosureScopes:input_label/7": $wi__input_label && $input_label__closures,
		"ClosureScopes:input_failA/8": $wi__input_failA && _unfilled_if($scope0_reason, 1) && $input_failA__closures
	}, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#4/subscribers", "input_label");
}, 1);
