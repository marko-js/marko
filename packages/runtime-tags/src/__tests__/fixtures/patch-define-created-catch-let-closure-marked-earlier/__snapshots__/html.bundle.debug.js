// template.marko
const $Info_content__walks = "b%c";
const $Info_content__template = "<!><!><!>";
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
	"__tests__/template.marko_6*shell": [[[[
		">#childScope/0>PatchTryBody:#text/0",
		"__tests__/template.marko_5*content",
		"__tests__/template.marko_4*content"
	]]], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Info_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Info_content__template)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $cg__input_failA = _client_guard($scope0_reason, 2), $wg__input_failA = _write_guard($scope0_reason, 2), $cg__input_failB = _client_guard($scope0_reason, 3), $wg__input_failB = _write_guard($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 4), $wi__input_label = _write_if($scope0_reason, 1), $wi__input_failA = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_failA__closures = new Set();
	const $input_failB__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.failA ? boom("a") : "ok", $wg__input_failA, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_failA#0:5/subscribe", $cg__input_failA);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_failA__closures, _scope($scope2_id, { _: $wi__input_failA && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), $cg__input_failA && "__tests__/template.marko_2_input_failA#0:5/subscribe", $wg__input_failA);
		$wg__input_failA || _resume_branch($scope2_id);
	}, void 0, () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<i>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 1)}</i>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_label#0:4/subscribe", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:4"), $cg__input_label && "__tests__/template.marko_1_input_label#0:4/subscribe", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, 0, "__tests__/template.marko_1*content", "__tests__/template.marko_2*content");
	const Info = { content: _content("__tests__/template.marko_3*content", () => {
		const $scope3_id = _scope_id();
		_scope_reason();
		_try($scope3_id, "#text/0", () => {
			const $scope5_reason = _scope_reason();
			const $scope5_id = _scope_id();
			_html(`<p>${_text_mark($scope5_id, "#text/0", input.failB ? boom("b") : "ok", $wg__input_failB, $scope0_reason, 3)}</p>`);
			$cg__input_failB && _patch_render($scope5_id, "__tests__/template.marko_5_input_failB#0:6/subscribe");
			_subscribe(_unfilled_if($scope0_reason, 3) && $input_failB__closures, _scope($scope5_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope3_id) }, "__tests__/template.marko", "11:4"), $cg__input_failB && "__tests__/template.marko_5_input_failB#0:6/subscribe", $wg__input_failB);
			$wg__input_failB || _resume_branch($scope5_id);
		}, void 0, () => {
			const $scope4_reason = _scope_reason();
			const $scope4_id = _scope_id();
			let q = input.label;
			_html(`<button class=q>${_text_mark($scope4_id, "#text/1", q)}</button>${_el_mark($scope4_id, "#button/0")}<em>${_text_mark($scope4_id, "#text/2", input.label, $wg__input_label, $scope0_reason, 1)}</em>`);
			_script($scope4_id, "__tests__/template.marko_4_q#3");
			_script($scope4_id, "__tests__/template.marko_4");
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope4_id, "__tests__/template.marko_4_input_label#0:4/subscribe", $cg__input_label);
			_filled_guard($scope0_reason, 1) && _patch_let($scope4_id, "__tests__/template.marko_4_q#3/fill", q);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope4_id, {
				q,
				_: _scope_with_id($scope3_id),
				"ClosureSignalIndex:input_label/8": $wi__input_label && 1
			}, "__tests__/template.marko", "13:6", { q: "14:12" }), $cg__input_label && "__tests__/template.marko_4_input_label#0:4/subscribe");
		}, 0, "__tests__/template.marko_4*content", "__tests__/template.marko_5*content");
		_scope($scope3_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "10:2");
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope6_id = _scope_id();
			const $childScope = _peek_scope_id($scope6_id, "#childScope/0", 0, 0, $scope0_id);
			Info.content({});
			_patch_child_end($childScope, $scope0_id);
			_scope($scope6_id, {
				_: $wi__input_show && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "24:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 4), 1, 0, 0, ["__tests__/template.marko_6*shell"], $scope0_reason, 4);
	_scope($scope0_id, {
		input_label: input.label,
		input_failB: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.failB,
		"ClosureScopes:input_label/8": $wi__input_label && $input_label__closures,
		"ClosureScopes:input_failA/9": $wi__input_failA && _unfilled_if($scope0_reason, 2) && $input_failA__closures,
		"ClosureScopes:input_failB/10": _write_if($scope0_reason, 3) && $input_failB__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_failB: ["input.failB"]
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#4/subscribers", "input_label"), _filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_failB", input.failB, !_server_guard($scope0_reason, 3)) && _client_guard($scope0_reason, 4) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_failB#6/subscribers", "input_failB"));
}, 1);
