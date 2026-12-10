// child.marko
const $template = "<button><!>:<!></button>";
const $walks = " D%c%l";
const $setup$1 = [[], ["a0"]];
_shells({ a: "a !a0; D%c%;<button><!>:<!></button>" });
var child_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope0_id, "c", count, 2)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", count);
	_scope($scope0_id, { g: count });
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "a", flush, "_a");
const $setup = [[["Pa", "b1"], ["Pb", "b0"]]];
_shells({
	b0: [[
		[],
		[],
		["b>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template)}`],
	b1: [[
		[],
		[],
		["b>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template)}`],
	b: [$setup, ";D%b%;<main><!><!></main>"]
});
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main>");
	_await($scope0_id, "a", input.first, (first) => {
		const $scope1_id = _scope_id();
		_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
		const $childScope = _peek_scope_id($scope1_id, "b", 0);
		$Child_withLoadAssets({ label: first });
		_patch_child_end();
		_scope($scope1_id, { b: _existing_scope($childScope) });
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_await($scope0_id, "b", input.second, (second) => {
		const $scope2_id = _scope_id();
		_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
		const $childScope2 = _peek_scope_id($scope2_id, "b", 1);
		$Child_withLoadAssets({ label: second });
		_patch_child_end();
		_scope($scope2_id, { b: _existing_scope($childScope2) });
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_html("</main>");
}, 1);
