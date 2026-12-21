// child.marko
const $template$1 = "<b>t</b><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[], ["__tests__/child.marko/effect#0"]];
_shells({ "__tests__/child.marko": "__tests__/child.marko !__tests__/child.marko/effect#0; b%;<b>t</b><!><!>" });
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<b>t</b>${_el_mark($scope0_id, "#b/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_html("<i>open</i>");
			_scope($scope1_id, {}, "__tests__/child.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/child.marko/effect#0");
	_patch_let($scope0_id, "__tests__/child.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_item: input.item,
		open
	}, "__tests__/child.marko", 0, {
		input_item: ["input.item"],
		open: "1:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_item", input.item, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button> </button><!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` D l%b/${_w0}&b`)($walks$1);
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko", [{
	type: "on-click",
	selector: "body"
}]);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/3>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` D l%b/${_w0}&b`)($walks$1)};${((_w0) => `<button> </button><!>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const item = { label: input.label };
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/3", 0);
	$Child_withLoadAssets({ item });
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, {
		item,
		count,
		"#childScope/3": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		item: "3:8",
		count: "4:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:item", item, !_server_guard($scope0_reason, 0));
}, 1);
