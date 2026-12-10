// template.marko
_shells({ a: "a !a2;D%b ;<main><!><button>show</button></main>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_title = _server_guard($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "xe", input.title, !$sg__input_title);
	const getTitle = _bind_resume(() => input.title, "a0", $scope0_id);
	let show = false;
	_html("<main>");
	_if(() => {}, $scope0_id, "a", 1, 1, 0, 0, 1);
	_html(`<button>show</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a2");
	$fg__input_title && _patch_render($scope0_id, "a1", "f");
	_patch_let($scope0_id, "a3", show);
	_scope($scope0_id, {
		e: input.title,
		f: getTitle
	}) || $fg__input_title && _patch_write($scope0_id, "xf", getTitle, !$sg__input_title);
}, 1);
