// tags/panel.marko
const $template = "<button>set</button><!><!>";
const $walks = " b%c";
const $setup$1 = [[[
	"Pb",
	"b5",
	"1"
]], ["b3"]];
_shells({
	b5: "b5 b1;D ;<span> </span>",
	b: [$setup$1, "; b%;<button>set</button><!><!>"]
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_n = _updates_from($scope0_reason, 0), $wi__input_n = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $count__closures = /* @__PURE__ */ new Set();
	const $global$1 = $global();
	let count = 1;
	_html(`<button>set</button>${_el_mark($scope0_id, "a")}`);
	_await($scope0_id, "b", resolveAfter(input.n + $global$1.n, 1), (value) => {
		const $scope1_id = _scope_id();
		_filled_guard((2 | $uf__input_n) << 1, 0) && _patch_write($scope1_id, "xc", value, !_server_guard((2 | $uf__input_n) << 1, 0));
		_html(`<span>${_text_mark($scope1_id, "a", count + value)}</span>`);
		_patch_render($scope1_id, "b0", _filled_guard((2 | $uf__input_n) << 1, 0) && "c");
		_subscribe($count__closures, _scope($scope1_id, { c: value }), "b1");
	}, 1, 0, 1, 0, (2 | $uf__input_n) << 1, 0, 1);
	_fill_global_subscribe("b2", $scope0_id, _client_guard($scope0_reason, 0));
	_script($scope0_id, "b3");
	_patch_let($scope0_id, "b4", count);
	_scope($scope0_id, {
		e: ($scope0_page && _unfilled_if() || $wi__input_n) && input.n,
		g: ($scope0_page || $wi__input_n) && count,
		h: $count__closures
	}) || _filled_guard($scope0_reason, 0) && (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && _patch_write($scope0_id, "xe", input.n, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}&b`)($walks)};${((_w0) => `${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	panel_default({ n: 1 });
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
