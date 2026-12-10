// tags/a.marko
const $template$4 = "<section><!></section>";
const $walks$4 = "D%l";
const $setup$4 = [[]];
_shells({ "__tests__/tags/a.marko": "__tests__/tags/a.marko;D%;<section><!></section>" });
var a_default = _template("__tests__/tags/a.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_tag__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_tag = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.tag || "p", { content: input.content }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/a.marko_0_input_tag#3_input_content#4/setup", (($fg__input_tag ? " input_tag" : "") + ($fg__input_content ? " input_content" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_tag: _write_if($scope0_reason, 2) && $ui__input_tag__OR__input_content && input.tag,
		input_content: _write_if($scope0_reason, 1) && $ui__input_tag__OR__input_content && input.content
	}, "__tests__/tags/a.marko", 0, {
		input_tag: ["input.tag"],
		input_content: ["input.content"]
	}) || ($fg__input_tag && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 2)));
});

// tags/b.marko
const $template$3 = "<div><!></div>";
const $walks$3 = "D%l";
const $setup$3 = [[]];
_shells({ "__tests__/tags/b.marko": "__tests__/tags/b.marko;D%;<div><!></div>" });
var b_default = _template("__tests__/tags/b.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_tag__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_tag = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.tag || "p", { content: input.content }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/b.marko_0_input_tag#3_input_content#4/setup", (($fg__input_tag ? " input_tag" : "") + ($fg__input_content ? " input_content" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_tag: _write_if($scope0_reason, 2) && $ui__input_tag__OR__input_content && input.tag,
		input_content: _write_if($scope0_reason, 1) && $ui__input_tag__OR__input_content && input.content
	}, "__tests__/tags/b.marko", 0, {
		input_tag: ["input.tag"],
		input_content: ["input.content"]
	}) || ($fg__input_tag && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 2)));
});

// tags/wrap.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;b%;<!><!><!>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_as__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_as = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.as ? a_default : b_default, { content: input.content }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/wrap.marko_0_input_as#3_input_content#4/setup", (($fg__input_as ? " input_as" : "") + ($fg__input_content ? " input_content" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_as: _write_if($scope0_reason, 2) && $ui__input_as__OR__input_content && input.as,
		input_content: _write_if($scope0_reason, 1) && $ui__input_as__OR__input_content && input.content
	}, "__tests__/tags/wrap.marko", 0, {
		input_as: ["input.as"],
		input_content: ["input.content"]
	}) || ($fg__input_as && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_as", input.as, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 2)));
});

// tags/host.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({
	"__tests__/tags/host.marko_1*content": "__tests__/tags/host.marko_1*content !__tests__/tags/host.marko_1; D ;<button> </button>",
	"__tests__/tags/host.marko": [$setup$1, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$2)}`]
});
var host_default = _template("__tests__/tags/host.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const Item = { content: _content("__tests__/tags/host.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<button>${_text_mark($scope1_id, "#text/1", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/tags/host.marko_1");
		$cg__input_label && _patch_render($scope1_id, "__tests__/tags/host.marko_1_input_label#0:3/subscribe");
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/host.marko", "1:2"), $cg__input_label && "__tests__/tags/host.marko_1_input_label#0:3/subscribe");
	}, $scope0_id, 0) };
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrap_default({ content: Item });
	_patch_child_end();
	_scope($scope0_id, {
		input_label: input.label,
		"ClosureScopes:input_label/5": _write_if($scope0_reason, 0) && $input_label__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/host.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	const data = $global$1.data;
	_if(() => {
		if (data.on) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			host_default({ label: data.label });
			_patch_child_end();
			_scope($scope1_id, {
				_: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, $scope0_page, 1, 0, 0, ["__tests__/template.marko_1*shell"]);
	_fill_global_subscribe("__tests__/template.marko_0_$global_data#6", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "PatchWrite:data_label", data?.label, 1);
	_scope($scope0_id, { data_label: _unfilled_if() && data?.label }, "__tests__/template.marko", 0, { data_label: ["data.label", "1:8"] });
}, 1);
