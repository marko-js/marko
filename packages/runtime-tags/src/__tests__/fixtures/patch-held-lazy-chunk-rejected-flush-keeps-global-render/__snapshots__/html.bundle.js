// child.marko
const $template = "<button>t</button><!><!>";
const $walks = " b%c";
const $setup$1 = [[], ["a1"]];
_shells({ a: "a !a1; b%;<button>t</button><!><!>" });
var child_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let open = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "a", $global$1.brand, $scope0_page)}</em>`);
			_fill_global_subscribe("a0", $scope1_id, 1);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", open);
	_scope($scope0_id, { c: open });
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "a", flush, "_a");
const $setup = [
	[],
	[],
	["b>", $setup$1]
];
_shells({
	b: [$setup, `;${((_w0) => `b%b/${_w0}&%c`)($walks)};${((_w0) => `<!><!>${_w0}<!><!>`)($template)}`],
	b0: [[
		[],
		[],
		["b>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template)}`]
});
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	$Child_withLoadAssets({});
	_patch_child_end();
	_if(() => {
		if (input.more) {
			const $scope1_id = _scope_id();
			const $childScope2 = _peek_scope_id($scope1_id, "b", 1);
			$Child_withLoadAssets({});
			_patch_child_end();
			_scope($scope1_id, { b: _existing_scope($childScope2) });
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["b0"], $scope0_reason, 0);
	_scope($scope0_id, { b: _existing_scope($childScope) });
}, 1);
