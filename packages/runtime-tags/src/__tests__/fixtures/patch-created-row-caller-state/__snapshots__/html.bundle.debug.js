// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/panel.marko": "__tests__/tags/panel.marko;b%;<!><!><!>",
	"__tests__/tags/panel.marko/shell#0": "__tests__/tags/panel.marko/shell#0;D%c%;<em><!>:<!></em>"
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_items = _unfilled_if($scope0_reason, 0), $fg__input_n = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "#text/0", item, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope1_id, "#text/1", input.n, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</em>`);
		_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/panel.marko/setup/input_n#1");
		_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "1:2");
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/panel.marko/shell#0", $scope0_reason, 0);
	$fg__input_n && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/panel.marko/setup/input_n#1", "input_n");
	_scope($scope0_id, { input_n: _write_if($scope0_reason, 0) && ($ui__input_items || _unfilled_if($scope0_reason, 1)) && input.n }, "__tests__/tags/panel.marko", 0, { input_n: ["input.n"] }) || $fg__input_n && $ui__input_items && _patch_write($scope0_id, "PatchMarkedWrite:input_n", input.n, !_server_guard($scope0_reason, 1));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button>+</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}& b`)("b%c")};${((_w0) => `<!>${_w0}<button>+</button>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_set_scope_reason(8 | _updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	panel_default({
		n: count,
		items: input.items
	});
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, {
		count,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
