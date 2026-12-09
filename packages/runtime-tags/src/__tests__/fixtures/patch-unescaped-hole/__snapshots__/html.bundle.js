// template.marko
_shells({ a: "a !a1;E l%b ;<main><div> </div><!><button>+</button></main>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_html = _write_guard($scope0_reason, 0), $fg__input_html = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<main><div>${_html_mark($scope0_id, "a", input.html, $wg__input_html, $scope0_reason, 0)}</div>`);
	_if(() => {}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "c")}</main>`);
	_script($scope0_id, "a1");
	$fg__input_html && _patch_render($scope0_id, "a0", "f");
	_patch_let($scope0_id, "a2", count);
	_scope($scope0_id, {
		f: input.html,
		g: count
	}) || $fg__input_html && _patch_write($scope0_id, "xf", input.html, !_server_guard($scope0_reason, 0));
}, 1);
