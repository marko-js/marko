// template.marko
const $class = [
	"\"btn px-4 py-2\"",
	"\"btn px-4 py-2 open\"",
	"\"btn px-4 py-2 active\"",
	"\"btn px-4 py-2 open active\""
];
_shells({ a: "a !a0; ;<button class=\"btn px-4 py-2\">menu</button>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_active = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button class=${$class[0 + (input.active ? 2 : 0)]}>menu</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a1", $fg__input_active && "d");
	_patch_let($scope0_id, "a2", open);
	_scope($scope0_id, {
		d: input.active,
		e: open
	}) || $fg__input_active && _patch_write($scope0_id, "xd", input.active, !_server_guard($scope0_reason, 0));
}, 1);
