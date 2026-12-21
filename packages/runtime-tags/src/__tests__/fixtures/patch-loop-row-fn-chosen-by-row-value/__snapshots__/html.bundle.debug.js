// tags/child.marko
const $template$1 = "<pre></pre>";
const $walks$1 = " b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/child.marko": "__tests__/tags/child.marko; ;<pre></pre>" });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_fn = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<pre></pre>${_el_mark($scope0_id, "#pre/0")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect/input_fn#0", 1, $fg__input_fn);
	_scope($scope0_id, { input_fn: input.fn }, "__tests__/tags/child.marko", 0, { input_fn: ["input.fn"] }) || $fg__input_fn && _patch_write($scope0_id, "PatchMarkedWrite:input_fn", input.fn, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#2": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b")};${$template$1}`]
});
function $fn2() {
	return "b";
}
_resume("__tests__/template.marko/fn/$fn2#1", $fn2);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_filled_guard($scope0_reason, 0) && _patch_write($scope1_id, "PatchMarkedWrite:item_x", item?.x, !_server_guard($scope0_reason, 0));
		_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		child_default({ fn: item.y > 0 ? _bind_resume(() => "a:" + item.x, "__tests__/template.marko/fn/$fn#0", $scope1_id) : $fn2 });
		_patch_child_end();
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/item_y+item_x#3");
		_scope($scope1_id, {
			item_x: item?.x,
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "1:2", { item_x: ["item.x", "1:6"] });
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#2", $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
