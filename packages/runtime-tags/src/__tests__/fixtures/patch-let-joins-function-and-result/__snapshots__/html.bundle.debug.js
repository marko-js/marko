// template.marko
const $template = "<p><!> <!></p>";
const $walks = "D%c%l";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !;D%c%;<p><!> <!></p>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_label = _write_if($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 2), $fg__input_prefix = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const get = () => input.name.toUpperCase();
	let first = get();
	let format = _resume_scoped((value) => input.prefix + value, "__tests__/template.marko_0/format", $scope0_id);
	_html(`<p>${_text_mark($scope0_id, "#text/0", first + input.label)} ${_text_mark($scope0_id, "#text/1", format(input.label), 2)}</p>`);
	!$cg__input_label && _patch_render($scope0_id, "__tests__/template.marko_0_input_label#6_first#8/setup", $fg__input_label && "input_label");
	!$cg__input_label && _patch_render($scope0_id, "__tests__/template.marko_0_input_label#6_format#10/setup", $fg__input_label && "input_label");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_first#8/fill", first);
	$fg__input_prefix && _patch_let($scope0_id, "__tests__/template.marko_0_format#10/fill", format);
	_scope($scope0_id, {
		input_prefix: input.prefix,
		input_label: input.label,
		first: $wi__input_label && first,
		format: $wi__input_label && format
	}, "__tests__/template.marko", 0, {
		input_prefix: ["input.prefix"],
		input_label: ["input.label"],
		first: "2:6",
		format: "3:6"
	}) || ($fg__input_prefix && _patch_write($scope0_id, "PatchMarkedWrite:input_prefix", input.prefix, !_server_guard($scope0_reason, 1)), $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)));
}, 1);
