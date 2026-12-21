// template.marko
const $template = "<!><!><a>Next</a><button class=open>Edit</button>";
const $walks = "b%b b b";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;b%b b ;<!><!><a>Next</a><button class=open>Edit</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_post_title = _filled_guard($scope0_reason, 1), $fg__input_post_tags = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let editing = false;
	_if(() => {
		if (editing) {
			const $scope1_id = _scope_id();
			let title = input.post.title;
			_html(`<form method=post><input${_attr_input_value($scope1_id, "#input/0", title, _resume_scoped((_new_title) => title = _new_title, "__tests__/template.marko/fn/$valueChange#0", $scope1_id))} name=title>${_el_mark($scope1_id, "#input/0")}<input${_attr_input_value($scope1_id, "#input/1", input.post.tags)} name=tags>${_el_mark($scope1_id, "#input/1", _write_guard($scope0_reason, 2))}</form><h1>${_text_mark($scope1_id, "#text/2", title)}</h1>`);
			_script($scope1_id, "__tests__/template.marko/effect#2");
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_post_title#4");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_post_tags#5");
			_scope($scope1_id, {}, "__tests__/template.marko", "2:2", { "ControlledHandler:#input/0": ["valueChange"] });
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<a${_attr("href", input.next, $scope0_id, "#a/1", $scope0_reason, 3)}>Next</a>${_el_mark($scope0_id, "#a/1", _write_guard($scope0_reason, 3))}<button class=open>Edit</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	$fg__input_post_title && _patch_render($scope0_id, "__tests__/template.marko/setup/input_post_title#4", "input_post_title");
	$fg__input_post_tags && _patch_render($scope0_id, "__tests__/template.marko/setup/input_post_tags#5", "input_post_tags");
	_patch_let($scope0_id, "__tests__/template.marko/fill/editing#3", editing);
	_scope($scope0_id, {
		input_post_title: input.post?.title,
		input_post_tags: input.post?.tags
	}, "__tests__/template.marko", 0, {
		input_post_title: ["input.post.title"],
		input_post_tags: ["input.post.tags"]
	}) || ($fg__input_post_title && _patch_write($scope0_id, "PatchMarkedWrite:input_post_title", input.post?.title, !_server_guard($scope0_reason, 1)), $fg__input_post_tags && _patch_write($scope0_id, "PatchMarkedWrite:input_post_tags", input.post?.tags, !_server_guard($scope0_reason, 2)));
}, 1);
