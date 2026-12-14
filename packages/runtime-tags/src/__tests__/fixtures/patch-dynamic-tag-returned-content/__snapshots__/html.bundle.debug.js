// tags/a.marko
const $template$5 = "";
const $walks$5 = "";
const $setup$5 = [[]];
_shells({ "__tests__/tags/a.marko": "^__tests__/tags/a.marko," });
var a_default = _template("__tests__/tags/a.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = input.content;
	return $return;
});

// tags/b.marko
const $template$4 = "<i></i>";
const $walks$4 = "b";
const $setup$4 = [[]];
_shells({ "__tests__/tags/b.marko": "^__tests__/tags/b.marko,<i></i>" });
var b_default = _template("__tests__/tags/b.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<i></i>");
	const $return = input.content;
	return $return;
});

// tags/sink.marko
const $template$3 = "<footer><!></footer>";
const $walks$3 = "D%l";
const $setup$3 = [[]];
_shells({ "__tests__/tags/sink.marko": "__tests__/tags/sink.marko;D%;<footer><!></footer>" });
var sink_default = _template("__tests__/tags/sink.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<footer>");
	_dynamic_tag($scope0_id, "#text/0", input.body, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</footer>");
	_scope($scope0_id, {}, "__tests__/tags/sink.marko", 0);
});

// tags/wrap.marko
const $template$2 = /*@__PURE__*/ ((_w0) => `<!><!><!><!><!><!>${_w0}`)($template$3);
const $walks$2 = /*@__PURE__*/ ((_w0) => `b1b%b%b%b%b/${_w0}&`)("D%l");
const $setup$2 = [
	[],
	[],
	["#childScope/6>", $setup$3]
];
_shells({
	"__tests__/tags/wrap.marko": [$setup$2, `;${((_w0) => `b1b%b%b%b%b/${_w0}&`)("D%l")};${((_w0) => `<!><!><!><!><!><!>${_w0}`)($template$3)}`],
	"__tests__/tags/wrap.marko_1*shell": "__tests__/tags/wrap.marko_1*shell;D%;<header><!></header>"
});
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cr__input_tag = _client_renders($scope0_reason, 3), $ui__input_first__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_first = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2), $fg__input_tag = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $inputfirstAB_scope = _peek_scope_id();
	let item = _dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.first ? a_default : b_default, { content: input.content }, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, "__tests__/tags/wrap.marko_0_item#13/var");
	_var($scope0_id, "#scopeOffset/1", $inputfirstAB_scope, "__tests__/tags/wrap.marko_0_item#13/var");
	_dynamic_tag($scope0_id, "#text/2", item, {}, 8);
	_dynamic_tag($scope0_id, "#text/3", $cr__input_tag ? 0 : input.tag || "p", { content: item }, 16);
	_dynamic_tag($scope0_id, "#text/4", $cr__input_tag ? 0 : input.tag || "section", [{ content: item }], 24, 0, 1);
	_if(() => {
		if (item) {
			const $scope1_id = _scope_id();
			_html("<header>");
			_dynamic_tag($scope1_id, "#text/0", item, {}, 32);
			_html("</header>");
			_scope($scope1_id, {}, "__tests__/tags/wrap.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/5", 1, 1, 1, 0, 0, ["__tests__/tags/wrap.marko_1*shell"], _return_source(item) << 1, 0);
	_set_scope_reason(_return_source(item) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/6", 5);
	sink_default({ body: item });
	_patch_child_end();
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/wrap.marko_0_input_first#9_input_content#10/setup", (($fg__input_first ? " input_first" : "") + ($fg__input_content ? " input_content" : "")).slice(1), $scope0_reason, 0);
	!_client_guard($scope0_reason, 3) && _patch_render($scope0_id, "__tests__/tags/wrap.marko_0_input_tag#12_item#13/setup", $fg__input_tag && "input_tag");
	_scope($scope0_id, {
		input_first: _write_if($scope0_reason, 2) && $ui__input_first__OR__input_content && input.first,
		input_content: _write_if($scope0_reason, 1) && $ui__input_first__OR__input_content && input.content,
		input_tag: input.tag,
		item: _write_if($scope0_reason, 3) && item,
		"#childScope/6": _existing_scope($childScope)
	}, "__tests__/tags/wrap.marko", 0, {
		input_first: ["input.first"],
		input_content: ["input.content"],
		input_tag: ["input.tag"],
		item: "3:25"
	}) || ($fg__input_first && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_first", input.first, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 2)), $fg__input_tag && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !_server_guard($scope0_reason, 3)));
});

// tags/host.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$2);
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({
	"__tests__/tags/host.marko_1*content": "__tests__/tags/host.marko_1*content !__tests__/tags/host.marko_1; D ;<button> </button>",
	"__tests__/tags/host.marko": [$setup$1, `;${((_w0) => `b/${_w0}&`)($walks$2)};${((_w0) => `<!>${_w0}`)($template$2)}`]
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
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			host_default({ label: input.label });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:4/setup");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_1_input_label#0:4/setup", "input_label");
	_scope($scope0_id, { input_label: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label }, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1));
}, 1);
