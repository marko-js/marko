// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell !__tests__/template.marko_1; ;<input>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_prefix = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id(), $fg__input_rows = _filled_guard($scope0_reason, 1);
		$fg__input_rows && _unfilled_if($scope0_reason, 2) && _patch_write($scope1_id, "PatchMarkedWrite:row_name", row?.name, !_server_guard($scope0_reason, 1));
		let name = `${input.prefix}${row.name}`;
		_html(`<input${_attr_input_value($scope1_id, "#input/0", name, _resume_scoped((_new_name) => name = _new_name, "__tests__/template.marko_1/valueChange", $scope1_id))}>${_el_mark($scope1_id, "#input/0")}`);
		_script($scope1_id, "__tests__/template.marko_1");
		_patch_render($scope1_id, "__tests__/template.marko_1_input_prefix#0:4_row_name#3/setup", ((_filled_guard($scope0_reason, 2) ? " >input_prefix" : "") + ($fg__input_rows ? " row_name" : "")).slice(1), $scope0_reason, 0);
		_patch_let($scope1_id, "__tests__/template.marko_1_name#5/fill", name, 1, $scope0_reason, 0);
		_scope($scope1_id, {
			row_name: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 0) && row?.name,
			name,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "1:2", {
			row_name: ["row.name", "1:6"],
			name: "2:10",
			"ControlledHandler:#input/0": ["valueChange"]
		});
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", $scope0_reason, 1);
	$fg__input_prefix && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko_1_input_prefix#0:4/setup", "input_prefix");
	_scope($scope0_id, { input_prefix: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 0) && input.prefix }, "__tests__/template.marko", 0, { input_prefix: ["input.prefix"] }) || $fg__input_prefix && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_prefix", input.prefix, !_server_guard($scope0_reason, 2));
}, 1);
