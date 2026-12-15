// tags/v:holder.marko.css
var v_holder_marko_default = "\n      .zCatch { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19catch-19style-19tag-19nonce-1btags-1bholder-1amarko_0); }\n    ";

// tags/holder.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom() {
	throw new Error("boom");
}
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/holder.marko_2*content",
	"__tests__/tags/holder.marko_1*content"
]]];
_shells({
	"__tests__/tags/holder.marko_2*content": "__tests__/tags/holder.marko_2*content;D ;<p> </p>",
	"__tests__/tags/holder.marko_1*content": "__tests__/tags/holder.marko_1*content PatchStyleShell:=#style/0",
	"__tests__/tags/holder.marko": [$setup$1, ";b%;<!><!><!>"]
});
var holder_default = _template("__tests__/tags/holder.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_tint = _client_guard($scope0_reason, 0), $wg__input_tint = _write_guard($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 1), $wg__input_fail = _write_guard($scope0_reason, 1), $wi__input_fail = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_tint__closures = new Set();
	const $input_fail__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.fail ? boom() : "ok", $wg__input_fail, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/tags/holder.marko_2_input_fail#0:4/subscribe", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_fail__closures, _scope($scope2_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }, "__tests__/tags/holder.marko", "4:2"), $cg__input_fail && "__tests__/tags/holder.marko_2_input_fail#0:4/subscribe", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope2_id);
	}, void 0, () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`${_style_html(`${_escape_style_value(input.tint, $scope1_id, "#style/0", "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19catch-19style-19tag-19nonce-1btags-1bholder-1amarko_0", $scope0_reason, 0)};`)}${_el_mark($scope1_id, "#style/0", $wg__input_tint)}<div class=zCatch></div>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/tags/holder.marko_1_input_tint#0:3/subscribe", $cg__input_tint);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_tint__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/holder.marko", "6:4"), $cg__input_tint && "__tests__/tags/holder.marko_1_input_tint#0:3/subscribe", $wg__input_tint);
		$wg__input_tint || _resume_branch($scope1_id);
	}, 0, "__tests__/tags/holder.marko_1*content", "__tests__/tags/holder.marko_2*content");
	_scope($scope0_id, {
		input_tint: input.tint,
		"ClosureScopes:input_tint/5": _write_if($scope0_reason, 0) && $input_tint__closures,
		"ClosureScopes:input_fail/6": $wi__input_fail && _unfilled_if($scope0_reason, 1) && $input_fail__closures
	}, "__tests__/tags/holder.marko", 0, { input_tint: ["input.tint"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_tint", input.tint, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/tags/holder.marko_0_input_tint#3/subscribers", "input_tint");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	holder_default({
		fail: input.fail,
		tint: input.tint
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
