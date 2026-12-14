// template.marko
_shells({ a: "a !a2;b%b ;<!><!><button class=open>Edit</button>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_type = _filled_guard($scope0_reason, 1), $fg__input_v = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let editing = false;
	_if(() => {}, $scope0_id, "a", 1, 1, 0, 0, 1);
	_html(`<button class=open>Edit</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a2");
	$fg__input_type && _patch_render($scope0_id, "a0", "e");
	$fg__input_v && _patch_render($scope0_id, "a1", "f");
	_patch_let($scope0_id, "a3", editing);
	_scope($scope0_id, {
		e: input.type,
		f: input.v
	}) || ($fg__input_type && _patch_write($scope0_id, "xe", input.type, !_server_guard($scope0_reason, 1)), $fg__input_v && _patch_write($scope0_id, "xf", input.v, !_server_guard($scope0_reason, 2)));
}, 1);
