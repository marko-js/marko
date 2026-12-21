// template.marko
const $template = "<!><!><button class=open>Edit</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b ;<!><!><button class=open>Edit</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_post_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let editing = false;
	_if(() => {
		if (editing) {
			const $scope1_id = _scope_id();
			_html(`<form method=post><input${_attr_input_value($scope1_id, "#input/0", input.post.title)} name=title>${_el_mark($scope1_id, "#input/0", _write_guard($scope0_reason, 0))}</form>`);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_post_title#2");
			_scope($scope1_id, {}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button class=open>Edit</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_post_title && _patch_render($scope0_id, "__tests__/template.marko/setup/input_post_title#2", "input_post_title");
	_patch_let($scope0_id, "__tests__/template.marko/fill/editing#1", editing);
	_scope($scope0_id, { input_post_title: input.post?.title }, "__tests__/template.marko", 0, { input_post_title: ["input.post.title"] }) || $fg__input_post_title && _patch_write($scope0_id, "PatchMarkedWrite:input_post_title", input.post?.title, !_server_guard($scope0_reason, 0));
}, 1);
