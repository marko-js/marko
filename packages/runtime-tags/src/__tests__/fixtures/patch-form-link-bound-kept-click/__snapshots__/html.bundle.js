// template.marko
_shells({ a: "a !a4;b%b b ;<!><!><a>Next</a><button class=open>Edit</button>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_post_title = _filled_guard($scope0_reason, 1), $fg__input_post_tags = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let editing = false;
	_if(() => {}, $scope0_id, "a");
	_html(`<a${_attr("href", input.next, $scope0_id, "b", $scope0_reason, 3)}>Next</a>${_el_mark($scope0_id, "b", _write_guard($scope0_reason, 3))}<button class=open>Edit</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a4");
	$fg__input_post_title && _patch_render($scope0_id, "a2", "g");
	$fg__input_post_tags && _patch_render($scope0_id, "a3", "h");
	_patch_let($scope0_id, "a5", editing);
	_scope($scope0_id, {
		g: input.post?.title,
		h: input.post?.tags
	}) || ($fg__input_post_title && _patch_write($scope0_id, "xg", input.post?.title, !_server_guard($scope0_reason, 1)), $fg__input_post_tags && _patch_write($scope0_id, "xh", input.post?.tags, !_server_guard($scope0_reason, 2)));
}, 1);
