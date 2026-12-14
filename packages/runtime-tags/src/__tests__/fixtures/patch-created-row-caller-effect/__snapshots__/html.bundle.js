// tags/child.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b2: "b2;D ;<p> </p>"
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items = _write_guard($scope0_reason, 1), $fg__input_count2 = _filled_guard($scope0_reason, 2), $cg__input_items = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 1), $fg__input_count = _filled_guard($scope0_reason, 2);
		$fg__input_items && _patch_write($scope1_id, "xc", item, !_server_guard($scope0_reason, 1));
		_html(`<p>${_text_mark($scope1_id, "a", item, $wg__input_items, $scope0_reason, 1)}</p>`);
		_script($scope1_id, "b0", $wg__input_items, ($fg__input_items || $fg__input_count) && (_client_guard($scope0_reason, 2) || $cg__input_items ? 2 : 1), (($fg__input_count ? " ^e" : "") + ($fg__input_items ? " c" : "")).slice(1), "b1", $scope0_reason, 0);
		_scope($scope1_id, {
			c: item,
			_: _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "b2", $scope0_reason, 1);
	$fg__input_count2 && $cg__input_items && _patch_render($scope0_id, "b3", "e");
	_scope($scope0_id, { e: input.count }) || $fg__input_count2 && _patch_write($scope0_id, "xe", input.count, !_server_guard($scope0_reason, 2));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["c>", $setup$1],
	["d>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => ` D l/${_w0}&/${_w1}&b`)("b%c", "b%c")};${((_w0, _w1) => `<button> </button>${_w0}${_w1}<!>`)($template, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_items = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(38 | $uf__input_items << 3);
	const $childScope = _peek_scope_id($scope0_id, "c", 0);
	child_default({
		items: input.items,
		count
	});
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | $uf__input_items << 3 | _updates_from($scope0_reason, 2) << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "d", 1);
	child_default({
		items: input.items,
		count: input.count
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", count);
	_scope($scope0_id, {
		i: count,
		c: _existing_scope($childScope),
		d: _existing_scope($childScope2)
	});
}, 1);
