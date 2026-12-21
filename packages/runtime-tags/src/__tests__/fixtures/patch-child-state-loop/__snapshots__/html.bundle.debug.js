// tags/list/index.marko
const $template$1 = "<ul></ul>";
const $walks$1 = " b";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/list/index.marko": "__tests__/tags/list/index.marko; ;<ul></ul>",
	"__tests__/tags/list/index.marko/shell#0": "__tests__/tags/list/index.marko/shell#0;D%b%;<li><!><!></li>"
});
var list_default = _template("__tests__/tags/list/index.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_items = _unfilled_if($scope0_reason, 0), $fg__input_suffix = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<ul>");
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_html(`<li>${_text_mark($scope1_id, "#text/0", item, _write_guard($scope0_reason, 0), $scope0_reason, 0)}${_text_mark($scope1_id, "#text/1", input.suffix, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</li>`);
		_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/list/index.marko/setup/input_suffix#1");
		_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/list/index.marko", "2:4");
	}, 0, $scope0_id, "#ul/0", 1, 1, 1, 0, 0, "__tests__/tags/list/index.marko/shell#0", $scope0_reason, 0);
	_html(`</ul>${_el_mark($scope0_id, "#ul/0")}`);
	$fg__input_suffix && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/list/index.marko/setup/input_suffix#1", "input_suffix");
	_scope($scope0_id, { input_suffix: _write_if($scope0_reason, 0) && ($ui__input_items || _unfilled_if($scope0_reason, 1)) && input.suffix }, "__tests__/tags/list/index.marko", 0, { input_suffix: ["input.suffix"] }) || $fg__input_suffix && $ui__input_items && _patch_write($scope0_id, "PatchMarkedWrite:input_suffix", input.suffix, !_server_guard($scope0_reason, 1));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}<button>+</button></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}& l`)(" b");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `D/${_w0}& l`)(" b")};${((_w0) => `<main>${_w0}<button>+</button></main>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<main>");
	_set_scope_reason(2 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	list_default({
		items: count ? ["a", "b"] : ["a"],
		suffix: input.s
	});
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, {
		count,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
