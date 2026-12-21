// tags/a.marko
const $template$4 = "";
const $walks$4 = "";
const $setup$4 = [[]];
_shells({ "__tests__/tags/a.marko": "^__tests__/tags/a.marko," });
var a_default = _template("__tests__/tags/a.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = input.content;
	return $return;
});

// tags/b.marko
const $template$3 = "<i></i>";
const $walks$3 = "b";
const $setup$3 = [[]];
_shells({ "__tests__/tags/b.marko": "^__tests__/tags/b.marko,<i></i>" });
var b_default = _template("__tests__/tags/b.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<i></i>");
	const $return = input.content;
	return $return;
});

// tags/wrap.marko
const $Sink_content__walks = "b%b%b%c";
const $Sink_content__template = "<!><!><!><!><!>";
const $template$2 = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!><!>`)($Sink_content__template);
const $walks$2 = /*@__PURE__*/ ((_w0) => `b1b/${_w0}&%c`)($Sink_content__walks);
const $setup$2 = [[]];
_shells({
	"__tests__/tags/wrap.marko": `__tests__/tags/wrap.marko;${((_w0) => `b1b/${_w0}&%c`)($Sink_content__walks)};${((_w0) => `<!><!>${_w0}<!><!>`)($Sink_content__template)}`,
	"__tests__/tags/wrap.marko/shell#3": "__tests__/tags/wrap.marko/shell#3;D%;<header><!></header>",
	"__tests__/tags/wrap.marko/shell#5": "__tests__/tags/wrap.marko/shell#5;D%;<footer><!></footer>",
	"__tests__/tags/wrap.marko/shell#7": "__tests__/tags/wrap.marko/shell#7;D%;<main><!></main>"
});
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_first__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_first = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const Sink = { content: _content("__tests__/tags/wrap.marko/content#1", ({ body, present }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__present = _write_guard($scope1_reason, 1), $wg__body = _write_guard($scope1_reason, 0), $cg__body = _client_guard($scope1_reason, 0), $wi__body = _write_if($scope1_reason, 0);
		_if(() => {
			if (present) {
				const $scope4_id = _scope_id();
				_html("<hr>");
				_write_if($scope1_reason, 1) && _scope($scope4_id, {}, "__tests__/tags/wrap.marko", "4:4");
				return 0;
			}
		}, $scope1_id, "#text/0", $wg__present, $wg__present, 0, 0, 1);
		_if(() => {
			if (body) {
				const $scope2_id = _scope_id();
				_html("<header>");
				_dynamic_tag($scope2_id, "#text/0", body, {}, 2, 0, 0, $wg__body, $scope1_reason, 0);
				_html("</header>");
				$cg__body && _patch_render($scope2_id, "__tests__/tags/wrap.marko/setup/body#4");
				$wi__body && _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/wrap.marko", "5:4");
				return 0;
			}
		}, $scope1_id, "#text/1", 1, $wg__body, 1, 0, 0, ["__tests__/tags/wrap.marko/shell#3"], $scope1_reason, 0);
		_for_of(body ? [1] : [], () => {
			const $scope3_id = _scope_id();
			_html("<footer>");
			_dynamic_tag($scope3_id, "#text/0", body, {}, 10, 0, 0, $wg__body, $scope1_reason, 0);
			_html("</footer>");
			$cg__body && _patch_render($scope3_id, "__tests__/tags/wrap.marko/setup/body#6");
			$wi__body && _scope($scope3_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/wrap.marko", "6:4");
		}, 0, $scope1_id, "#text/2", 1, 1, 1, 0, 0, "__tests__/tags/wrap.marko/shell#5", $scope1_reason, 0);
		_scope($scope1_id, {}, "__tests__/tags/wrap.marko", "3:2");
	}, $scope0_id) };
	const $inputfirstAB_scope = _peek_scope_id();
	let item = _dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.first ? a_default : b_default, { content: input.content }, 17, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, "__tests__/tags/wrap.marko/var/item#0");
	_var($scope0_id, "#scopeOffset/1", $inputfirstAB_scope, "__tests__/tags/wrap.marko/var/item#0");
	_set_scope_reason(8 | _return_source(item) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/2", 3);
	Sink.content({
		body: item,
		present: item
	});
	_patch_child_end();
	_if(() => {
		if (item) {
			const $scope5_id = _scope_id();
			_html("<main>");
			_dynamic_tag($scope5_id, "#text/0", item, {}, 32);
			_html("</main>");
			_scope($scope5_id, {}, "__tests__/tags/wrap.marko", "10:2");
			return 0;
		}
	}, $scope0_id, "#text/3", 1, 1, 1, 0, 0, ["__tests__/tags/wrap.marko/shell#7"], _return_source(item) << 1, 0);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/wrap.marko/setup/input_first+input_content#2", (($fg__input_first ? " input_first" : "") + ($fg__input_content ? " input_content" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_first: _write_if($scope0_reason, 2) && $ui__input_first__OR__input_content && input.first,
		input_content: _write_if($scope0_reason, 1) && $ui__input_first__OR__input_content && input.content,
		"#childScope/2": _existing_scope($childScope)
	}, "__tests__/tags/wrap.marko", 0, {
		input_first: ["input.first"],
		input_content: ["input.content"]
	}) || ($fg__input_first && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_first", input.first, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 2)));
});

// tags/host.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$2);
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({
	"__tests__/tags/host.marko/content#0": "__tests__/tags/host.marko/content#0 !__tests__/tags/host.marko/effect#1; D ;<button> </button>",
	"__tests__/tags/host.marko": [$setup$1, `;${((_w0) => `b/${_w0}&b`)($walks$2)};${((_w0) => `<!>${_w0}<!>`)($template$2)}`]
});
var host_default = _template("__tests__/tags/host.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const Item = { content: _content("__tests__/tags/host.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<button>${_text_mark($scope1_id, "#text/1", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/tags/host.marko/effect#1");
		$cg__input_label && _patch_render($scope1_id, "__tests__/tags/host.marko/subscribe/input_label#2");
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/host.marko", "1:2"), $cg__input_label && "__tests__/tags/host.marko/subscribe/input_label#2");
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
	"__tests__/template.marko/shell#0": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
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
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_label#1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#0"], $scope0_reason, 0);
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label#1", "input_label");
	_scope($scope0_id, { input_label: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label }, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1));
}, 1);
