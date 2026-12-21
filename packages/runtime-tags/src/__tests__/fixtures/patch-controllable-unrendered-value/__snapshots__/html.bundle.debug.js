// template.marko
const $template = "<button class=inc> </button><!><!>";
const $walks = " D l%c";
const $setup = [[], ["__tests__/template.marko/effect#2"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#2; D l%;<button class=inc> </button><!><!>",
	"__tests__/template.marko/shell#5": "__tests__/template.marko/shell#5 !__tests__/template.marko/effect#3; b ;<input class=b><input type=checkbox class=c>"
});
function $checkedChange(next) {
	console.log(next);
}
function $valueChange(next) {
	console.log(next);
}
_resume("__tests__/template.marko/fn/$checkedChange#1", $checkedChange);
_resume("__tests__/template.marko/fn/$valueChange#0", $valueChange);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_value = _filled_guard($scope0_reason, 2), $fg__input_flag = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=inc>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<input${_attr_input_value($scope1_id, "#input/0", input.value, $valueChange, 3, $scope0_reason, 2)} class=b>${_el_mark($scope1_id, "#input/0")}<input${_attr_input_checked($scope1_id, "#input/1", input.flag, $checkedChange, 3, $scope0_reason, 3)} type=checkbox class=c>${_el_mark($scope1_id, "#input/1")}`);
			_script($scope1_id, "__tests__/template.marko/effect#3");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_value#6");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_flag#7");
			_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2", {
				"ControlledHandler:#input/0": ["valueChange", "4:30"],
				"ControlledHandler:#input/1": ["checkedChange", "5:47"]
			});
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#5"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko/effect#2");
	$fg__input_value && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_value#6", "input_value");
	$fg__input_flag && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_flag#7", "input_flag");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#4", n);
	_scope($scope0_id, {
		input_value: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.value,
		input_flag: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.flag,
		n
	}, "__tests__/template.marko", 0, {
		input_value: ["input.value"],
		input_flag: ["input.flag"],
		n: "1:6"
	}) || ($fg__input_value && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_value", input.value, !_server_guard($scope0_reason, 2)), $fg__input_flag && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_flag", input.flag, !_server_guard($scope0_reason, 3)));
}, 1);
