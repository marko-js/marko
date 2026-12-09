// tags/child.marko
const $template = "<button class=hold>hold <!></button>";
const $walks = " Db%l";
const $setup = [[], ["b0"]];
_shells({ b: "b !b0; Db%;<button class=hold>hold <!></button>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button class=hold>hold ${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { d: input }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input, !_server_guard($scope0_reason, 0));
});

// template.marko
_shells({
	a: "a !a3;b%b D ;<!><!><button class=call> </button>",
	a2: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_items = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let held = null;
	let shown = "none";
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_filled_guard($scope0_reason, 0) && _patch_write($scope1_id, "xd", item?.label, !_server_guard($scope0_reason, 0));
		_set_scope_reason($uf__input_items << 1 | $uf__input_items << 3);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		child_default({
			actions: { read: _bind_resume(() => item.label, "a0", $scope1_id) },
			label: item.label,
			hold: _bind_resume(function(actions) {
				held = actions;
			}, "a1", $scope1_id)
		});
		_patch_child_end();
		_scope($scope1_id, {
			d: item?.label,
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a2", $scope0_reason, 0);
	_html(`<button class=call>${_text_mark($scope0_id, "c", shown, 1, 0, 0)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a3");
	_patch_let($scope0_id, "a4", held);
	_scope($scope0_id, { g: held });
}, 1);
