// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b ;<main><!><button>+</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_on = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let active = false;
	_html("<main>");
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.on ? card_a_default : null, { label: active });
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on+active#2", $fg__input_on && "input_on");
	_patch_let($scope0_id, "__tests__/template.marko/fill/active#1", active);
	_scope($scope0_id, {
		input_on: input.on,
		active
	}, "__tests__/template.marko", 0, {
		input_on: ["input.on"],
		active: "2:6"
	}) || $fg__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 0));
}, 1);
