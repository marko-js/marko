// page.marko
const $template$1 = "<button class=row><!>:<!></button>";
const $walks$1 = " D%c%l";
const $setup$1 = [[], ["__tests__/page.marko/effect#0"]];
_shells({ "__tests__/page.marko": "__tests__/page.marko !__tests__/page.marko/effect#0; D%c%;<button class=row><!>:<!></button>" });
var page_default = _template("__tests__/page.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button class=row>${_text_mark($scope0_id, "#text/1", input.n, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope0_id, "#text/2", count, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/page.marko/effect#0");
	_patch_let($scope0_id, "__tests__/page.marko/fill/count#1", count);
	_scope($scope0_id, { count }, "__tests__/page.marko", 0, { count: "1:6" });
});

// template.marko
const $template = "<button> </button><ul></ul>";
const $walks = " D l b";
const $Page_withLoadAssets = withLoadAssets(() => page_default, "__tests__/page.marko", flush, "ready:__tests__/page.marko");
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; D l ;<button> </button><ul></ul>",
	"__tests__/template.marko/shell#2": [[
		[],
		[],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `D%b/${_w0}&l`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<li><!>${_w0}</li>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>${_text_mark($scope0_id, "#text/1", open ? "close" : "open")}</button>${_el_mark($scope0_id, "#button/0")}<ul>`);
	_for_of(input.rows, (n) => {
		const $scope1_id = _scope_id();
		_html("<li>");
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/1", 0);
		$Page_withLoadAssets({ n });
		_patch_child_end();
		_html("</li>");
		_scope($scope1_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", "6:4");
	}, (n) => n, $scope0_id, "#ul/2", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#2", $scope0_reason, 0);
	_html(`</ul>${_el_mark($scope0_id, "#ul/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#1", open);
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "3:6" });
}, 1);
