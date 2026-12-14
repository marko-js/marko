// template.marko
_shells({ a: "a !a3;b%bD l ;<!><!><p> </p><button class=open>Edit</button>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_post_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let editing = false;
	_if(() => {}, $scope0_id, "a");
	_html(`<p>${_text_mark($scope0_id, "b", input.post.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p><button class=open>Edit</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a3");
	$fg__input_post_title && _patch_render($scope0_id, "a2", "g");
	_patch_let($scope0_id, "a4", editing);
	_scope($scope0_id, { g: input.post?.title }) || $fg__input_post_title && _patch_write($scope0_id, "xg", input.post?.title, !_server_guard($scope0_reason, 0));
}, 1);
