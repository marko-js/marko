// template.marko
const $template = "<!><!><p> </p><button class=open>Edit</button>";
const $walks = "b%bD l b";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;b%bD l ;<!><!><p> </p><button class=open>Edit</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_post_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let editing = false;
	_if(() => {
		if (editing) {
			const $scope1_id = _scope_id();
			let title = input.post.title;
			_html(`<form method=post><input${_attr_input_value($scope1_id, "#input/0", title, _resume_scoped((_new_title) => title = _new_title, "__tests__/template.marko/fn/$valueChange#0", $scope1_id))} name=title>${_el_mark($scope1_id, "#input/0")}</form><h1>${_text_mark($scope1_id, "#text/1", title)}</h1>`);
			_script($scope1_id, "__tests__/template.marko/effect#2");
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_post_title#4");
			_scope($scope1_id, {}, "__tests__/template.marko", "2:2", { "ControlledHandler:#input/0": ["valueChange"] });
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<p>${_text_mark($scope0_id, "#text/1", input.post.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p><button class=open>Edit</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	$fg__input_post_title && _patch_render($scope0_id, "__tests__/template.marko/setup/input_post_title#4", "input_post_title");
	_patch_let($scope0_id, "__tests__/template.marko/fill/editing#3", editing);
	_scope($scope0_id, { input_post_title: input.post?.title }, "__tests__/template.marko", 0, { input_post_title: ["input.post.title"] }) || $fg__input_post_title && _patch_write($scope0_id, "PatchMarkedWrite:input_post_title", input.post?.title, !_server_guard($scope0_reason, 0));
}, 1);
