// template.marko
const $template = "<button>more</button><input>";
const $walks = " b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b ;<button>more</button><input>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_q = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button>more</button>${_el_mark($scope0_id, "#button/0")}<input${_attr_input_value($scope0_id, "#input/1", input.q + n)}>${_el_mark($scope0_id, "#input/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_q+n#2", $fg__input_q && "input_q");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#1", n);
	_scope($scope0_id, {
		input_q: input.q,
		n
	}, "__tests__/template.marko", 0, {
		input_q: ["input.q"],
		n: "1:6"
	}) || $fg__input_q && _patch_write($scope0_id, "PatchMarkedWrite:input_q", input.q, !_server_guard($scope0_reason, 0));
}, 1);
