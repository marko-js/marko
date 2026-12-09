// template.marko
_shells({
	a: "a !;b%bD ;<!><!><p> </p>",
	a1: "a1 !a0; D ;<button class=r> </button>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_items = _server_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_for_of(input.items, (item, i) => {
		const $scope1_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 0);
		$fg__input_items && _patch_write($scope1_id, "xe", item?.v, !$sg__input_items);
		$fg__input_items && _patch_write($scope1_id, "xg", i, !$sg__input_items);
		_html(`<button class=r>${_text_mark($scope1_id, "b", item.id, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a0");
		_scope($scope1_id, {
			e: item?.v,
			g: i,
			_: _scope_with_id($scope0_id)
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a1", $scope0_reason, 0);
	_html(`<p>${_text_mark($scope0_id, "b", count)}</p>`);
	_patch_let($scope0_id, "a2", count);
	_scope($scope0_id, { f: count });
}, 1);
