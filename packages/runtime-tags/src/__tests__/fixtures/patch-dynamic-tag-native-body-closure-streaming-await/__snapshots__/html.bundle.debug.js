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
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko/shell#5",
	"",
	"__tests__/template.marko/content#3"
]]];
_shells({
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1 !__tests__/template.marko/effect#2; D ;<button> </button>",
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6;b%;<!><!><!>",
	"__tests__/template.marko/shell#5": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#6"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"],
	"__tests__/template.marko/shell#8": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`],
	"__tests__/template.marko/shell#9": "__tests__/template.marko/shell#9,<p>none</p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_promise__closures = new Set();
	const $global$1 = $global();
	const filters = $global$1.data.filters;
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.promise, (v) => {
			const $scope2_id = _scope_id();
			_filled_guard($scope0_reason, 0) && _patch_write($scope2_id, "PatchMarkedWrite:v", v, !_server_guard($scope0_reason, 0));
			_if(() => {
				if (!filters) {
					const $scope6_id = _scope_id();
					_html("<p>none</p>");
					_scope($scope6_id, {}, "__tests__/template.marko", "4:6");
					return 0;
				} else {
					const $scope3_id = _scope_id();
					_set_scope_reason(0);
					const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0);
					fold_default({ content: _content("__tests__/template.marko/content#1", () => {
						const $scope4_reason = _scope_reason();
						const $scope4_id = _scope_id();
						_html(`<button>${_text_mark($scope4_id, "#text/1", filters.on, 1, 4, 0)}</button>${_el_mark($scope4_id, "#button/0")}`);
						_script($scope4_id, "__tests__/template.marko/effect#2");
						_scope($scope4_id, { _: _scope_with_id($scope3_id) }, "__tests__/template.marko", "6:8");
					}, $scope3_id, 0) });
					_patch_child_end();
					_scope($scope3_id, {
						_: _scope_with_id($scope2_id),
						"#childScope/0": _existing_scope($childScope)
					}, "__tests__/template.marko", "5:6");
					return 1;
				}
			}, $scope2_id, "#text/0", 1, $scope0_page, 1, 0, 0, ["__tests__/template.marko/shell#9", "__tests__/template.marko/shell#8"]);
			_unfilled_if() && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/filters#7", 0, 1);
			_scope($scope2_id, { v }, "__tests__/template.marko", "3:4", { v: "3:10" });
		}, 1, 0, 1, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_promise#0", 1);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2"), _client_guard($scope0_reason, 0) && "__tests__/template.marko/subscribe/input_promise#0", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_html("loading");
	}, void 0, "__tests__/template.marko/content#3");
	_fill_global_subscribe("__tests__/template.marko/global/$global_data#4", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "PatchWrite:filters_on", filters?.on, 1);
	_scope($scope0_id, {
		filters,
		filters_on: _unfilled_if() && filters?.on,
		"ClosureScopes:input_promise/6": _write_if($scope0_reason, 0) && $input_promise__closures
	}, "__tests__/template.marko", 0, {
		filters: "1:8",
		filters_on: ["filters.on", "1:8"]
	}) || _patch_write($scope0_id, "PatchMarkedWrite:filters", filters);
}, 1);
