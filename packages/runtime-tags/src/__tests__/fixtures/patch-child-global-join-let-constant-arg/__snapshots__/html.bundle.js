// tags/panel.marko
const $template = "<button>set</button><span> </span>";
const $walks = " bD l";
const $setup$1 = [[], ["b1"]];
_shells({ b: "b !b1; bD ;<button>set</button><span> </span>" });
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_n = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let count = 1;
	const value = input.n + $global$1.n;
	_html(`<button>set</button>${_el_mark($scope0_id, "a")}<span>${_text_mark($scope0_id, "b", count + value)}</span>`);
	_fill_global_subscribe("b0", $scope0_id, _client_guard($scope0_reason, 0));
	_script($scope0_id, "b1");
	_patch_render($scope0_id, "b2", _filled_guard((2 | $uf__input_n) << 1, 0) && "h");
	_patch_let($scope0_id, "b3", count);
	_scope($scope0_id, {
		e: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input.n,
		g: ($scope0_page || _write_if($scope0_reason, 0)) && count,
		h: value
	}) || _filled_guard((2 | $uf__input_n) << 1, 0) && _patch_write($scope0_id, "xh", value, !_server_guard((2 | $uf__input_n) << 1, 0));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}&`)($walks)};${$template}`] });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	panel_default({ n: 1 });
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
