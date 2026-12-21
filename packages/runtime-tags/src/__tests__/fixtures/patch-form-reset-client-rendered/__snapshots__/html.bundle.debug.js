// template.marko
const $template = "<button>open</button><!><p> </p>";
const $walks = " b%bD l";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1; b%bD ;<button>open</button><!><p> </p>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_plain = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let open = false;
	let text = input.text;
	_html(`<button>open</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_html(`<form method=POST action=/save><input${_attr_input_value($scope1_id, "#input/0", input.plain)} name=plain>${_el_mark($scope1_id, "#input/0", _write_guard($scope0_reason, 1))}<input${_attr_input_value($scope1_id, "#input/1", text, _resume_scoped((_new_text) => text = _new_text, "__tests__/template.marko/fn/$valueChange#0", $scope1_id))} name=text>${_el_mark($scope1_id, "#input/1")}<button>save</button></form>`);
			_script($scope1_id, "__tests__/template.marko/effect#2");
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_plain#5");
			_scope($scope1_id, {}, "__tests__/template.marko", "4:2", { "ControlledHandler:#input/1": ["valueChange"] });
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_html(`<p>${_text_mark($scope0_id, "#text/2", text)}</p>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	$fg__input_plain && _patch_render($scope0_id, "__tests__/template.marko/setup/input_plain#5", "input_plain");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#3", open);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko/fill/text#4", text);
	_scope($scope0_id, {
		input_plain: input.plain,
		text
	}, "__tests__/template.marko", 0, {
		input_plain: ["input.plain"],
		text: "2:6"
	}) || $fg__input_plain && _patch_write($scope0_id, "PatchMarkedWrite:input_plain", input.plain, !_server_guard($scope0_reason, 1));
}, 1);
