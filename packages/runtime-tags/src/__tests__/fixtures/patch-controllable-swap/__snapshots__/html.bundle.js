// template.marko
_shells({ a: "a !a2;E l ;<main><h1> </h1><input></main>" });
function $loud(next) {
	document.querySelector("main").dataset.got = next.toUpperCase();
}
function $plain(next) {
	document.querySelector("main").dataset.got = next;
}
_resume("a1", $loud);
_resume("a0", $plain);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_value__OR__input_big = _unfilled_if($scope0_reason, 0), $fg__input_value = _filled_guard($scope0_reason, 2), $fg__input_big = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const plain = $plain;
	const loud = $loud;
	_html(`<main><h1>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</h1><input${_attr_input_value($scope0_id, "b", input.value, input.big ? loud : plain, 3, $scope0_reason, 0)}>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a2");
	$ui__input_value__OR__input_big && _patch_write($scope0_id, "wh", plain, 1);
	$ui__input_value__OR__input_big && _patch_write($scope0_id, "wi", loud, 1);
	_patch_render($scope0_id, "a3", (($fg__input_value ? " f" : "") + ($fg__input_big ? " g" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 3) && $ui__input_value__OR__input_big && input.value,
		g: $ui__input_value__OR__input_big && input.big,
		h: $ui__input_value__OR__input_big && plain,
		i: $ui__input_value__OR__input_big && loud
	}) || ($fg__input_value && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xf", input.value, !_server_guard($scope0_reason, 2)), $fg__input_big && $ui__input_value__OR__input_big && _patch_write($scope0_id, "xg", input.big, !_server_guard($scope0_reason, 3)));
}, 1);
