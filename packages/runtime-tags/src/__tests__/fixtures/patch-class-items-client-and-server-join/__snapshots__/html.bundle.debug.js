// template.marko
const $template = "<button class=\"btn px-4 py-2\">menu</button>";
const $walks = " b";
const $class = [
	"\"btn px-4 py-2\"",
	"\"btn px-4 py-2 open\"",
	"\"btn px-4 py-2 active\"",
	"\"btn px-4 py-2 open active\""
];
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; ;<button class=\"btn px-4 py-2\">menu</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_active = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button class=${$class[(open ? 1 : 0) + (input.active ? 2 : 0)]}>menu</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_0_input_active#3_open#4/setup", $fg__input_active && "input_active");
	_patch_let($scope0_id, "__tests__/template.marko_0_open#4/fill", open);
	_scope($scope0_id, {
		input_active: input.active,
		open
	}, "__tests__/template.marko", 0, {
		input_active: ["input.active"],
		open: "1:6"
	}) || $fg__input_active && _patch_write($scope0_id, "PatchMarkedWrite:input_active", input.active, !_server_guard($scope0_reason, 0));
}, 1);
