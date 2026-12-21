// template.marko
const $template = "<output></output>";
const $walks = " b";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko; ;<output></output>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const item = { t: input.title };
	_html(`<output></output>${_el_mark($scope0_id, "#output/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect/item#0", 1, $fg__input_title);
	_scope($scope0_id, { item }, "__tests__/template.marko", 0, { item: "1:8" }) || $fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:item", item, !_server_guard($scope0_reason, 0));
}, 1);
