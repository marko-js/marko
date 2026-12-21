// child.marko
const $template$1 = "<button>t</button><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[], ["__tests__/child.marko/effect#0"]];
_shells({ "__tests__/child.marko": "__tests__/child.marko !__tests__/child.marko/effect#0; b%;<button>t</button><!><!>" });
var child_default = _template("__tests__/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let open = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "#text/0", $global$1.brand, $scope0_page)}</em>`);
			_fill_global_subscribe("__tests__/child.marko/global/$global_brand#2", $scope1_id, 1);
			_scope($scope1_id, {}, "__tests__/child.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/child.marko/effect#0");
	_patch_let($scope0_id, "__tests__/child.marko/fill/open#1", open);
	_scope($scope0_id, { open }, "__tests__/child.marko", 0, { open: "1:6" });
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!><!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b%b/${_w0}&%c`)($walks$1);
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
const $setup = [
	[],
	[],
	["#childScope/1>", $setup$1]
];
_shells({
	"__tests__/template.marko": [$setup, `;${((_w0) => `b%b/${_w0}&%c`)($walks$1)};${((_w0) => `<!><!>${_w0}<!><!>`)($template$1)}`],
	"__tests__/template.marko/shell#0": [[
		[],
		[],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	$Child_withLoadAssets({});
	_patch_child_end();
	_if(() => {
		if (input.more) {
			const $scope1_id = _scope_id();
			const $childScope2 = _peek_scope_id($scope1_id, "#childScope/1", 1);
			$Child_withLoadAssets({});
			_patch_child_end();
			_scope($scope1_id, { "#childScope/1": _existing_scope($childScope2) }, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#0"], $scope0_reason, 0);
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
