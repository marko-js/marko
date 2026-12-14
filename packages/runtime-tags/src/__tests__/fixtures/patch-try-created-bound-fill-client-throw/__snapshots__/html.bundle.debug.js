// tags/outer.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(message) {
	throw new Error(message);
}
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/outer.marko_1*content",
	"__tests__/tags/outer.marko_3*content"
]]];
_shells({
	"__tests__/tags/outer.marko_3*content": "__tests__/tags/outer.marko_3*content",
	"__tests__/tags/outer.marko_1*content": "__tests__/tags/outer.marko_1*content;b%;<!><!><!>",
	"__tests__/tags/outer.marko": [$setup$1, ";b%;<!><!><!>"],
	"__tests__/tags/outer.marko_2*shell": "__tests__/tags/outer.marko_2*shell !;b%;<!><!><!>"
});
var outer_default = _template("__tests__/tags/outer.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 1), $wi__input_show__OR__input_content = _write_if($scope0_reason, 0), $ui__input_content = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_content__closures = new Set();
	const $input_show__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				let content = input.content;
				_if(() => {
					if (content) {
						const $scope4_id = _scope_id();
						_html(`<p>${_escape(boom("bound fill"))}</p>`);
						_scope($scope4_id, {}, "__tests__/tags/outer.marko", "7:6");
						return 0;
					}
				}, $scope2_id, "#text/0", 1, 1, 0, 0, 1);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/tags/outer.marko_2_input_content#0:4/subscribe", $cg__input_content);
				_filled_guard($scope0_reason, 2) && _patch_let($scope2_id, "__tests__/tags/outer.marko_2_content#1/fill", content);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_content__closures, _scope($scope2_id, { _: $wi__input_show__OR__input_content && _scope_with_id($scope1_id) }, "__tests__/tags/outer.marko", "5:4"), $cg__input_content && "__tests__/tags/outer.marko_2_input_content#0:4/subscribe");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/tags/outer.marko_2*shell"], $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/outer.marko_1_input_show#0:3/subscribe", $cg__input_show);
		$wi__input_show__OR__input_content && _subscribe(_unfilled_if($scope0_reason, 1) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/outer.marko", "4:2"), $cg__input_show && "__tests__/tags/outer.marko_1_input_show#0:3/subscribe", $wg__input_show);
		$wg__input_show || $wi__input_show__OR__input_content && _resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<b>${_text_mark($scope3_id, "#text/0", err.message, 1, 4, 0)}</b>`);
		_scope($scope3_id, {}, "__tests__/tags/outer.marko", "9:4");
	}, 0, "__tests__/tags/outer.marko_3*content", "__tests__/tags/outer.marko_1*content");
	_scope($scope0_id, {
		input_content: $wi__input_show && ($ui__input_show || $ui__input_content) && input.content,
		"ClosureScopes:input_content/6": _write_if($scope0_reason, 2) && ($ui__input_content || $ui__input_show) && $input_content__closures,
		"ClosureScopes:input_show/5": $wi__input_show && $ui__input_show && $input_show__closures
	}, "__tests__/tags/outer.marko", 0, { input_content: ["input.content"] }) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 2)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/tags/outer.marko_0_input_content#4/subscribers", "input_content");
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
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_show = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_show << 1 | $uf__input_show << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	outer_default({
		show: input.show,
		content: _content_resume("__tests__/template.marko_1*content", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html("<em>content</em>");
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
