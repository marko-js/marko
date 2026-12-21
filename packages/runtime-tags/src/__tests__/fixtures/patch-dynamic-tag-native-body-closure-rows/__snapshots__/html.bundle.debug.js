// tags/fold.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/fold.marko/content#0": "__tests__/tags/fold.marko/content#0;b%;<!><!><!>",
	"__tests__/tags/fold.marko": "__tests__/tags/fold.marko;b%;<!><!><!>"
});
var fold_default = _template("__tests__/tags/fold.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 2), $wg__input_content = _write_guard($scope0_reason, 2), $wi__input_as__OR__input_content = _write_if($scope0_reason, 0), $ui__input_as = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_content__closures = new Set();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.as || "div", {}, 10, _content_resume("__tests__/tags/fold.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_dynamic_tag($scope1_id, "#text/0", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/tags/fold.marko/subscribe/input_content#1", $cg__input_content);
		$wi__input_as__OR__input_content && _subscribe(_unfilled_if($scope0_reason, 2) && $input_content__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/fold.marko", "1:4"), $cg__input_content && "__tests__/tags/fold.marko/subscribe/input_content#1", $wg__input_content);
		$wg__input_content || $wi__input_as__OR__input_content && _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content) && _patch_subscribers($scope0_id, "__tests__/tags/fold.marko/subscribers/input_content#2", "input_content"), { input_content: input.content })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		input_content: _write_if($scope0_reason, 1) && ($ui__input_as || _unfilled_if($scope0_reason, 2)) && input.content,
		"ClosureScopes:input_content/5": _write_if($scope0_reason, 2) && $input_content__closures
	}, "__tests__/tags/fold.marko", 0, { input_content: ["input.content"] }) || _filled_guard($scope0_reason, 2) && $ui__input_as && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/tags/fold.marko/subscribers/input_content#2", "input_content");
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0 !__tests__/template.marko/effect#1; D ;<button> </button>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#3": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const filters = $global$1.data.filters;
	_for_of($global$1.data.rows, (row) => {
		const $scope1_id = _scope_id();
		_patch_write($scope1_id, "PatchMarkedWrite:row", row);
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		fold_default({ content: _content("__tests__/template.marko/content#0", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_html(`<button>${_text_mark($scope2_id, "#text/1", filters.on, 1, 4, 0)}</button>${_el_mark($scope2_id, "#button/0")}`);
			_script($scope2_id, "__tests__/template.marko/effect#1");
			_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:4");
		}, $scope1_id, 0) });
		_patch_child_end();
		_scope($scope1_id, {
			row,
			_: _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "2:2", { row: "2:6" });
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3");
	_fill_global_subscribe("__tests__/template.marko/global/$global_data#2", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "PatchWrite:filters_on", filters?.on, 1);
	_scope($scope0_id, {
		filters,
		filters_on: _unfilled_if() && filters?.on
	}, "__tests__/template.marko", 0, {
		filters: "1:8",
		filters_on: ["filters.on", "1:8"]
	}) || _patch_write($scope0_id, "PatchMarkedWrite:filters", filters);
}, 1);
