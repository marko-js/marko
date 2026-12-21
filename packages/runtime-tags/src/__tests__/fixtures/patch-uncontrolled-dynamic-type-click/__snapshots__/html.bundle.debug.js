// template.marko
const $template = "<!><!><button class=open>Edit</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b ;<!><!><button class=open>Edit</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_type = _filled_guard($scope0_reason, 1), $fg__input_v = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let editing = false;
	_if(() => {
		if (editing) {
			const $scope1_id = _scope_id();
			_html(`<form><input${_attr_input_value($scope1_id, "#input/0", input.v)}${_attr("type", input.type)}>${_el_mark($scope1_id, "#input/0", _write_guard($scope0_reason, 0))}</form>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_type#2");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_v#3");
			_scope($scope1_id, {}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button class=open>Edit</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_type && _patch_render($scope0_id, "__tests__/template.marko/setup/input_type#2", "input_type");
	$fg__input_v && _patch_render($scope0_id, "__tests__/template.marko/setup/input_v#3", "input_v");
	_patch_let($scope0_id, "__tests__/template.marko/fill/editing#1", editing);
	_scope($scope0_id, {
		input_type: input.type,
		input_v: input.v
	}, "__tests__/template.marko", 0, {
		input_type: ["input.type"],
		input_v: ["input.v"]
	}) || ($fg__input_type && _patch_write($scope0_id, "PatchMarkedWrite:input_type", input.type, !_server_guard($scope0_reason, 1)), $fg__input_v && _patch_write($scope0_id, "PatchMarkedWrite:input_v", input.v, !_server_guard($scope0_reason, 2)));
}, 1);
