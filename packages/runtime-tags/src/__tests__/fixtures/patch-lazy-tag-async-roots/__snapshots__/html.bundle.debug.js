// child.marko
const $template$1 = "<button><!>:<!></button>";
const $walks$1 = " D%c%l";
const $setup$1 = [[], ["__tests__/child.marko/effect#0"]];
_shells({ "__tests__/child.marko": "__tests__/child.marko !__tests__/child.marko/effect#0; D%c%;<button><!>:<!></button>" });
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope0_id, "#text/2", count, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/child.marko/effect#0");
	_patch_let($scope0_id, "__tests__/child.marko/fill/count#1", count);
	_scope($scope0_id, { count }, "__tests__/child.marko", 0, { count: "1:6" });
});

// template.marko
const $template = "<main><!><!></main>";
const $walks = "D%b%l";
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
const $setup = [[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#0"], ["PatchAwaitBody:#text/1", "__tests__/template.marko/shell#1"]]];
_shells({
	"__tests__/template.marko/shell#1": [[
		[],
		[],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1)}`],
	"__tests__/template.marko/shell#0": [[
		[],
		[],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1)}`],
	"__tests__/template.marko": [$setup, ";D%b%;<main><!><!></main>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main>");
	_await($scope0_id, "#text/0", input.first, (first) => {
		const $scope1_id = _scope_id();
		_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/1", 0);
		$Child_withLoadAssets({ label: first });
		_patch_child_end();
		_scope($scope1_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", "4:4");
	}, 1, 0, 1, $scope0_reason, 0);
	_await($scope0_id, "#text/1", input.second, (second) => {
		const $scope2_id = _scope_id();
		_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
		const $childScope2 = _peek_scope_id($scope2_id, "#childScope/1", 1);
		$Child_withLoadAssets({ label: second });
		_patch_child_end();
		_scope($scope2_id, { "#childScope/1": _existing_scope($childScope2) }, "__tests__/template.marko", "5:4");
	}, 1, 0, 1, $scope0_reason, 1);
	_html("</main>");
}, 1);
