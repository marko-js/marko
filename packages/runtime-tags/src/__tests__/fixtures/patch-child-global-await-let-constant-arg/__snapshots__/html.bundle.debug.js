// tags/panel.marko
const $template$1 = "<button>set</button><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[[
	"PatchAwaitBody:#text/1",
	"__tests__/tags/panel.marko_1*content",
	"1"
]], ["__tests__/tags/panel.marko_0"]];
_shells({
	"__tests__/tags/panel.marko_1*content": "__tests__/tags/panel.marko_1*content __tests__/tags/panel.marko_1_count#0:6/subscribe;D ;<span> </span>",
	"__tests__/tags/panel.marko": [$setup$1, "; b%;<button>set</button><!><!>"]
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_n = _updates_from($scope0_reason, 0), $wi__input_n = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $count__closures = new Set();
	const $global$1 = $global();
	let count = 1;
	_html(`<button>set</button>${_el_mark($scope0_id, "#button/0")}`);
	_await($scope0_id, "#text/1", resolveAfter(input.n + $global$1.n, 1), (value) => {
		const $scope1_id = _scope_id();
		_filled_guard((2 | $uf__input_n) << 1, 0) && _patch_write($scope1_id, "PatchMarkedWrite:value", value, !_server_guard((2 | $uf__input_n) << 1, 0));
		_html(`<span>${_text_mark($scope1_id, "#text/0", count + value)}</span>`);
		_patch_render($scope1_id, "__tests__/tags/panel.marko_1_count#0:6_value#2/setup", _filled_guard((2 | $uf__input_n) << 1, 0) && "value");
		_subscribe($count__closures, _scope($scope1_id, { value }, "__tests__/tags/panel.marko", "4:2", { value: "4:8" }), "__tests__/tags/panel.marko_1_count#0:6/subscribe");
	}, 1, 0, 1, 0, (2 | $uf__input_n) << 1, 0, 1);
	_fill_global_subscribe("__tests__/tags/panel.marko_0_input_n#4_$global_n#9", $scope0_id, _client_guard($scope0_reason, 0));
	_script($scope0_id, "__tests__/tags/panel.marko_0");
	_patch_let($scope0_id, "__tests__/tags/panel.marko_0_count#6/fill", count);
	_scope($scope0_id, {
		input_n: ($scope0_page && _unfilled_if() || $wi__input_n) && input.n,
		count: ($scope0_page || $wi__input_n) && count,
		"ClosureScopes:count/7": $count__closures
	}, "__tests__/tags/panel.marko", 0, {
		input_n: ["input.n"],
		count: "2:6"
	}) || _filled_guard($scope0_reason, 0) && (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && _patch_write($scope0_id, "PatchMarkedWrite:input_n", input.n, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&b`)($walks$1)};${((_w0) => `${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	panel_default({ n: 1 });
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
