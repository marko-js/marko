// template.marko
const $template = "<main><!><button>+</button><output></output></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;D%b ;<main><!><button>+</button><output></output></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_prefix = _server_guard($scope0_reason, 0), $fg__input_prefix = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_prefix && _patch_write($scope0_id, "PatchMarkedWrite:input_prefix", input.prefix, !$sg__input_prefix);
	const onChange = _bind_resume((next) => {
		document.querySelector("output").textContent = input.prefix + next;
	}, "__tests__/template.marko/fn/$onChange#0", $scope0_id);
	let open = false;
	_html("<main>");
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_html(`<input${_attr_input_value($scope1_id, "#input/0", "x", onChange)}>${_el_mark($scope1_id, "#input/0")}`);
			_script($scope1_id, "__tests__/template.marko/effect#2");
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/onChange#4");
			_scope($scope1_id, {}, "__tests__/template.marko", "6:4", { "ControlledHandler:#input/0": ["valueChange", "7:22"] });
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}<output></output></main>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	$fg__input_prefix && _patch_render($scope0_id, "__tests__/template.marko/setup/onChange#4", "onChange");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#3", open);
	_scope($scope0_id, {
		input_prefix: input.prefix,
		onChange,
		open
	}, "__tests__/template.marko", 0, {
		input_prefix: ["input.prefix"],
		onChange: "1:8",
		open: "4:6"
	}) || $fg__input_prefix && _patch_write($scope0_id, "PatchMarkedWrite:onChange", onChange, !$sg__input_prefix);
}, 1);
