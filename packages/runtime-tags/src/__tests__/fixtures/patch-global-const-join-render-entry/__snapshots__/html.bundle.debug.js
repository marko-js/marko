// template.marko
const $template = "<button>t</button><p> </p>";
const $walks = " bD l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; bD ;<button>t</button><p> </p>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let n = 0;
	const x = $global$1.brand + n;
	_html(`<button>t</button>${_el_mark($scope0_id, "#button/0")}<p>${_text_mark($scope0_id, "#text/1", x + input.label)}</p>`);
	_fill_global_subscribe("__tests__/template.marko/global/$global_brand#1", $scope0_id, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label+x#3", $fg__input_label && "input_label");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#2", n);
	_scope($scope0_id, {
		input_label: input.label,
		n,
		x: _write_if($scope0_reason, 0) && x
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		n: "1:6",
		x: "3:8"
	}) || $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0));
}, 1);
