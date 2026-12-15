// tags/wrapper.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom() {
	throw new Error("boom");
}
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/wrapper.marko_2*content",
	"__tests__/tags/wrapper.marko_1*content"
]]];
_shells({
	"__tests__/tags/wrapper.marko_2*content": "__tests__/tags/wrapper.marko_2*content;D ;<p> </p>",
	"__tests__/tags/wrapper.marko_1*content": "__tests__/tags/wrapper.marko_1*content",
	"__tests__/tags/wrapper.marko": [$setup$1, ";b%;<!><!><!>"]
});
var wrapper_default = _template("__tests__/tags/wrapper.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_fallback = _client_guard($scope0_reason, 0), $wg__input_fallback = _write_guard($scope0_reason, 0), $wg__input_content = _write_guard($scope0_reason, 1), $cg__input_content = _client_guard($scope0_reason, 1), $cg__input_fail = _client_guard($scope0_reason, 2), $wg__input_fail = _write_guard($scope0_reason, 2), $wi__input_fail = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_fallback__closures = new Set();
	const $input_content__closures = new Set();
	const $input_fail__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.fail ? boom() : "ok", $wg__input_fail, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/tags/wrapper.marko_2_input_fail#0:5/subscribe", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _scope($scope2_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }, "__tests__/tags/wrapper.marko", "4:2"), $cg__input_fail && "__tests__/tags/wrapper.marko_2_input_fail#0:5/subscribe", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope2_id);
	}, void 0, () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "#text/0", input.fallback, {}, 2, 0, 0, $wg__input_fallback, $scope0_reason, 0);
		_dynamic_tag($scope1_id, "#text/1", input.content, {}, 10, 0, 0, $wg__input_content, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/tags/wrapper.marko_1_input_fallback#0:3/subscribe", $cg__input_fallback);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/wrapper.marko_1_input_content#0:4/subscribe", $cg__input_content);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_content__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_fallback__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/wrapper.marko", "6:4"), $cg__input_fallback && "__tests__/tags/wrapper.marko_1_input_fallback#0:3/subscribe", $wg__input_fallback || $wg__input_content), $cg__input_content && "__tests__/tags/wrapper.marko_1_input_content#0:4/subscribe", $wg__input_fallback || $wg__input_content);
		$wg__input_fallback || $wg__input_content || _resume_branch($scope1_id);
	}, 0, "__tests__/tags/wrapper.marko_1*content", "__tests__/tags/wrapper.marko_2*content");
	_scope($scope0_id, {
		input_fallback: input.fallback,
		input_content: input.content,
		"ClosureScopes:input_fallback/6": _write_if($scope0_reason, 0) && $input_fallback__closures,
		"ClosureScopes:input_content/7": _write_if($scope0_reason, 1) && $input_content__closures,
		"ClosureScopes:input_fail/8": $wi__input_fail && _unfilled_if($scope0_reason, 2) && $input_fail__closures
	}, "__tests__/tags/wrapper.marko", 0, {
		input_fallback: ["input.fallback"],
		input_content: ["input.content"]
	}) || (_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_fallback", input.fallback, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/tags/wrapper.marko_0_input_fallback#3/subscribers", "input_fallback"), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/tags/wrapper.marko_0_input_content#4/subscribers", "input_content"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrapper_default({
		fail: input.fail,
		fallback: attrTag({ content: _content_resume("__tests__/template.marko_2*content", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_html(`<em>${_text_mark($scope2_id, "#text/0", $global$1.label, 1, 4, 0)}</em>`);
			_fill_global_subscribe("__tests__/template.marko_2_$global_label#0:6", $scope2_id);
			_scope($scope2_id, {}, "__tests__/template.marko", "2:4");
		}, $scope0_id) }),
		content: _content_resume("__tests__/template.marko_1*content", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_html(`<b>${_text_mark($scope1_id, "#text/0", $global$1.label, 1, 4, 0)}</b>`);
			_fill_global_subscribe("__tests__/template.marko_1_$global_label#0:6", $scope1_id);
			_scope($scope1_id, {}, "__tests__/template.marko", "1:2");
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
