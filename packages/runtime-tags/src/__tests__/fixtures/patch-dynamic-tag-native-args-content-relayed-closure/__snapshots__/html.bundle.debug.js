// tags/wrap.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;b%;<!><!><!>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_as__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_as = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.as || "div", [{ content: input.content }], 1, 0, 1, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/wrap.marko/setup/input_as+input_content#0", (($fg__input_as ? " input_as" : "") + ($fg__input_content ? " input_content" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_as: _write_if($scope0_reason, 2) && $ui__input_as__OR__input_content && input.as,
		input_content: _write_if($scope0_reason, 1) && $ui__input_as__OR__input_content && input.content
	}, "__tests__/tags/wrap.marko", 0, {
		input_as: ["input.as"],
		input_content: ["input.content"]
	}) || ($fg__input_as && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_as", input.as, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 2)));
});

// tags/relay.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({
	"__tests__/tags/relay.marko/content#0": "__tests__/tags/relay.marko/content#0;b%;<!><!><!>",
	"__tests__/tags/relay.marko": [$setup$1, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$2)}`]
});
var relay_default = _template("__tests__/tags/relay.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 0), $wg__input_content = _write_guard($scope0_reason, 0), $wi__input_content = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_content__closures = new Set();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 1);
	wrap_default({ content: _content("__tests__/tags/relay.marko/content#0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "#text/0", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 0);
		$cg__input_content && _patch_render($scope1_id, "__tests__/tags/relay.marko/subscribe/input_content#1");
		$wi__input_content && _subscribe(_unfilled_if($scope0_reason, 0) && $input_content__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/relay.marko", "1:2"), $cg__input_content && "__tests__/tags/relay.marko/subscribe/input_content#1", $wg__input_content);
	}, $scope0_id, 0) });
	_patch_child_end();
	_scope($scope0_id, {
		"ClosureScopes:input_content/4": $wi__input_content && $input_content__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/relay.marko", 0);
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
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`],
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4,<p>none</p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	const filters = $global$1.data.filters;
	_if(() => {
		if (!filters) {
			const $scope3_id = _scope_id();
			_html("<p>none</p>");
			_scope($scope3_id, {}, "__tests__/template.marko", "2:2");
			return 0;
		} else {
			const $scope1_id = _scope_id();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			relay_default({ content: _content("__tests__/template.marko/content#0", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_html(`<button>${_text_mark($scope2_id, "#text/1", filters.on, 1, 4, 0)}</button>${_el_mark($scope2_id, "#button/0")}`);
				_script($scope2_id, "__tests__/template.marko/effect#1");
				_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:4");
			}, $scope1_id, 0) });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "3:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, $scope0_page, 1, 0, 0, ["__tests__/template.marko/shell#4", "__tests__/template.marko/shell#3"]);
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
