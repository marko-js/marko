// tags/child.marko
const $template = "<button class=hold>hold <!></button><button class=call> </button>";
const $walks = " Db%l D l";
const $setup = [[], ["b0"]];
_shells({ b: "b !b0; Db%l D ;<button class=hold>hold <!></button><button class=call> </button>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let held = null;
	_html(`<button class=hold>hold ${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</button>${_el_mark($scope0_id, "a")}<button class=call>${_text_mark($scope0_id, "d", "none", 1, 0, 0)}</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "b0");
	_patch_let($scope0_id, "b1", held);
	_scope($scope0_id, {
		g: input.actions,
		i: held
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xg", input.actions, !_server_guard($scope0_reason, 0));
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a1: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_filled_guard($scope0_reason, 0) && _patch_write($scope1_id, "xd", item?.label, !_server_guard($scope0_reason, 0));
		_set_scope_reason(_updates_from($scope0_reason, 0) << 3);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		child_default({
			actions: { read: _resume_scoped(() => item.label, "a0", $scope1_id) },
			label: item.label
		});
		_patch_child_end();
		_scope($scope1_id, {
			d: item?.label,
			a: _existing_scope($childScope)
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a1", $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
