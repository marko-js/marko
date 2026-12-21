// tags/child.marko
const $template$1 = "<button class=hold>hold <!></button><button class=call> </button>";
const $walks$1 = " Db%l D l";
const $setup$1 = [[], ["__tests__/tags/child.marko/effect#0"]];
_shells({ "__tests__/tags/child.marko": "__tests__/tags/child.marko !__tests__/tags/child.marko/effect#0; Db%l D ;<button class=hold>hold <!></button><button class=call> </button>" });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let held = null;
	let shown = "none";
	_html(`<button class=hold>hold ${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</button>${_el_mark($scope0_id, "#button/0")}<button class=call>${_text_mark($scope0_id, "#text/3", shown, 1, 0, 0)}</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect#0");
	_patch_let($scope0_id, "__tests__/tags/child.marko/fill/held#1", held);
	_scope($scope0_id, {
		input_actions: input.actions,
		held
	}, "__tests__/tags/child.marko", 0, {
		input_actions: ["input.actions"],
		held: "1:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#1": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_filled_guard($scope0_reason, 0) && _patch_write($scope1_id, "PatchMarkedWrite:item_label", item?.label, !_server_guard($scope0_reason, 0));
		_set_scope_reason(_updates_from($scope0_reason, 0) << 3);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		child_default({
			actions: { read: _resume_scoped(() => item.label, "__tests__/template.marko/fn/$actions#0", $scope1_id) },
			label: item.label
		});
		_patch_child_end();
		_scope($scope1_id, {
			item_label: item?.label,
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "1:2", { item_label: ["item.label", "1:6"] });
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#1", $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
