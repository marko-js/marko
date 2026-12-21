// template.marko
const $template = "<main><h1> </h1><input></main>";
const $walks = "E l l";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;E l ;<main><h1> </h1><input></main>" });
function $handler(next) {
	document.querySelector("main").dataset.got = next;
}
_resume("__tests__/template.marko/fn/$handler#0", $handler);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_value__OR__input_wire = _unfilled_if($scope0_reason, 0), $fg__input_value = _filled_guard($scope0_reason, 2), $fg__input_wire = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const handler = $handler;
	_html(`<main><h1>${_text_mark($scope0_id, "#text/0", input.title, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</h1><input${_attr_input_value($scope0_id, "#input/1", input.value, input.wire ? handler : undefined, 3, $scope0_reason, 0)}>${_el_mark($scope0_id, "#input/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	$ui__input_value__OR__input_wire && _patch_write($scope0_id, "PatchWrite:handler", handler, 1);
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_value+input_wire+handler#2", (($fg__input_value ? " input_value" : "") + ($fg__input_wire ? " input_wire" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_value: _write_if($scope0_reason, 3) && $ui__input_value__OR__input_wire && input.value,
		input_wire: $ui__input_value__OR__input_wire && input.wire,
		handler: $ui__input_value__OR__input_wire && handler
	}, "__tests__/template.marko", 0, {
		input_value: ["input.value"],
		input_wire: ["input.wire"],
		handler: "1:8",
		"ControlledHandler:#input/1": ["valueChange", "4:28"]
	}) || ($fg__input_value && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_value", input.value, !_server_guard($scope0_reason, 2)), $fg__input_wire && $ui__input_value__OR__input_wire && _patch_write($scope0_id, "PatchMarkedWrite:input_wire", input.wire, !_server_guard($scope0_reason, 3)));
}, 1);
