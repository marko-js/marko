// tags/panel.marko
const $template$1 = "<button>set</button><span> </span>";
const $walks$1 = " bD l";
const $setup$1 = [[], ["__tests__/tags/panel.marko_0"]];
_shells({ "__tests__/tags/panel.marko": "__tests__/tags/panel.marko !__tests__/tags/panel.marko_0; bD ;<button>set</button><span> </span>" });
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_n = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let count = 1;
	const value = input.n + $global$1.n;
	_html(`<button>set</button>${_el_mark($scope0_id, "#button/0")}<span>${_text_mark($scope0_id, "#text/1", count + value)}</span>`);
	_fill_global_subscribe("__tests__/tags/panel.marko_0_input_n#4_$global_n#7", $scope0_id, _client_guard($scope0_reason, 0));
	_script($scope0_id, "__tests__/tags/panel.marko_0");
	_patch_render($scope0_id, "__tests__/tags/panel.marko_0_count#6_value#7/setup", _filled_guard((2 | $uf__input_n) << 1, 0) && "value");
	_patch_let($scope0_id, "__tests__/tags/panel.marko_0_count#6/fill", count);
	_scope($scope0_id, {
		input_n: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input.n,
		count: ($scope0_page || _write_if($scope0_reason, 0)) && count,
		value
	}, "__tests__/tags/panel.marko", 0, {
		input_n: ["input.n"],
		count: "1:6",
		value: "3:8"
	}) || _filled_guard((2 | $uf__input_n) << 1, 0) && _patch_write($scope0_id, "PatchMarkedWrite:value", value, !_server_guard((2 | $uf__input_n) << 1, 0));
});

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	panel_default({ n: 1 });
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
