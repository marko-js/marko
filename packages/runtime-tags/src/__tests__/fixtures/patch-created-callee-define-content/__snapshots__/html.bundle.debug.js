// tags/forward-if.marko
const $Inner_content__walks = "b%c";
const $Inner_content__template = "<!><!><!>";
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/forward-if.marko": "__tests__/tags/forward-if.marko;b%;<!><!><!>",
	"__tests__/tags/forward-if.marko_2*shell": `__tests__/tags/forward-if.marko_2*shell >#childScope/0>;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Inner_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Inner_content__template)}`
});
var forward_if_default = _template("__tests__/tags/forward-if.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 1), $wg__input_content = _write_guard($scope0_reason, 1), $wi__input_content__OR__input_show = _write_if($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_content__closures = new Set();
	const Inner = { content: _content("__tests__/tags/forward-if.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_dynamic_tag($scope1_id, "#text/0", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 1);
		$cg__input_content && _patch_render($scope1_id, "__tests__/tags/forward-if.marko_1_input_content#0:3/subscribe");
		$wi__input_content__OR__input_show && _subscribe(_unfilled_if($scope0_reason, 1) && $input_content__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/forward-if.marko", "1:2"), $cg__input_content && "__tests__/tags/forward-if.marko_1_input_content#0:3/subscribe", $wg__input_content);
		$wg__input_content || $wi__input_content__OR__input_show && _resume_branch($scope1_id);
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 1, 0, $scope0_id);
			Inner.content({});
			_patch_child_end($childScope, $scope0_id);
			_scope($scope2_id, {
				_: $wi__input_show && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/tags/forward-if.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/tags/forward-if.marko_2*shell"], $scope0_reason, 2);
	_scope($scope0_id, {
		input_content: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.content,
		"ClosureScopes:input_content/5": _write_if($scope0_reason, 1) && $input_content__closures
	}, "__tests__/tags/forward-if.marko", 0, { input_content: ["input.content"] }) || _filled_guard($scope0_reason, 1) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 1)) && _client_guard($scope0_reason, 2) && _patch_subscribers($scope0_id, "__tests__/tags/forward-if.marko_0_input_content#3/subscribers", "input_content");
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
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content,<em>static</em>",
	"__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_show = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_show << 1 | $uf__input_show << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	forward_if_default({
		show: input.show,
		content: _content_resume("__tests__/template.marko_1*content", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html("<em>static</em>");
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
