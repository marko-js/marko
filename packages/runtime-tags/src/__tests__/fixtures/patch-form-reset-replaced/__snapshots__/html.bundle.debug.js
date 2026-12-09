// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell __tests__/template.marko_1_text#0:6_$valueChange#0:7/setup!__tests__/template.marko_1;D b ;<form method=POST action=/one><input name=plain><input name=text></form>",
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell __tests__/template.marko_2_text#0:6_$valueChange#0:7/setup!__tests__/template.marko_2;D b ;<form method=POST action=/two><input name=plain><input name=text></form>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_plain = _write_guard($scope0_reason, 2), $cg__input_plain = _client_guard($scope0_reason, 2), $wi__input_step = _write_if($scope0_reason, 1), $ui__input_step = _unfilled_if($scope0_reason, 1), $fg__input_plain = _filled_guard($scope0_reason, 2), $cg__input_step = _client_guard($scope0_reason, 1), $wg__input_step = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let text = input.text;
	const $valueChange = _resume_scoped((_new_text) => text = _new_text, "__tests__/template.marko_0/valueChange2", $scope0_id);
	_if(() => {
		if (input.step === 1) {
			const $scope1_id = _scope_id();
			_html(`<form method=POST action=/one><input${_attr_input_value($scope1_id, "#input/0", input.plain, 0, 1, $scope0_reason, 2)} name=plain>${_el_mark($scope1_id, "#input/0", $wg__input_plain)}<input${_attr_input_value($scope1_id, "#input/1", text, $valueChange)} name=text>${_el_mark($scope1_id, "#input/1")}</form>`);
			_script($scope1_id, "__tests__/template.marko_1");
			$cg__input_plain && _patch_render($scope1_id, "__tests__/template.marko_1_input_plain#0:5/setup");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2", { "ControlledHandler:#input/1": ["valueChange"] });
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html(`<form method=POST action=/two><input${_attr_input_value($scope2_id, "#input/0", input.plain, 0, 1, $scope0_reason, 2)} name=plain>${_el_mark($scope2_id, "#input/0", $wg__input_plain)}<input${_attr_input_value($scope2_id, "#input/1", text, $valueChange)} name=text>${_el_mark($scope2_id, "#input/1")}</form>`);
			_script($scope2_id, "__tests__/template.marko_2");
			$cg__input_plain && _patch_render($scope2_id, "__tests__/template.marko_2_input_plain#0:5/setup");
			_scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "8:2", { "ControlledHandler:#input/1": ["valueChange"] });
			return 1;
		}
	}, $scope0_id, "#text/0", 1, $wg__input_step, 1, 0, 0, ["__tests__/template.marko_1*shell", "__tests__/template.marko_2*shell"], $scope0_reason, 1);
	_patch_write($scope0_id, "PatchWrite:$valueChange", $valueChange, 1);
	$fg__input_plain && $cg__input_step && _patch_render($scope0_id, "__tests__/template.marko_1_input_plain#0:5/setup", "input_plain");
	$fg__input_plain && $cg__input_step && _patch_render($scope0_id, "__tests__/template.marko_2_input_plain#0:5/setup", "input_plain");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_text#6/fill", text);
	_scope($scope0_id, {
		input_plain: $wi__input_step && ($ui__input_step || _unfilled_if($scope0_reason, 2)) && input.plain,
		text: $wi__input_step && text,
		$valueChange
	}, "__tests__/template.marko", 0, {
		input_plain: ["input.plain"],
		text: "1:6",
		$valueChange: 0
	}) || $fg__input_plain && $ui__input_step && _patch_write($scope0_id, "PatchMarkedWrite:input_plain", input.plain, !_server_guard($scope0_reason, 2));
	$wg__input_step || _resume_branch($scope0_id);
}, 1);
