// template.marko
_shells({ a: "a !a1;b%b ;<!><!><button class=open>Edit</button>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_post_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let editing = false;
	_if(() => {}, $scope0_id, "a", 1, 1, 0, 0, 1);
	_html(`<button class=open>Edit</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a1");
	$fg__input_post_title && _patch_render($scope0_id, "a0", "f");
	_patch_let($scope0_id, "a2", editing);
	_scope($scope0_id, { f: input.post?.title }) || $fg__input_post_title && _patch_write($scope0_id, "xf", input.post?.title, !_server_guard($scope0_reason, 0));
}, 1);
