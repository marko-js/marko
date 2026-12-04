// tags/text-field.marko
const $template$2 = "<input>";
const $walks$2 = " b";
const $setup$2 = [[], ["__tests__/tags/text-field.marko_0"]];
_shells({ "__tests__/tags/text-field.marko": "__tests__/tags/text-field.marko !__tests__/tags/text-field.marko_0; ;<input>" });
var text_field_default = _template("__tests__/tags/text-field.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_value__OR__input_valueChange = _unfilled_if($scope0_reason, 0), $fg__input_value = _filled_guard($scope0_reason, 2), $fg__input_valueChange = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	_html(`<input${_attr_input_value($scope0_id, "#input/0", input.value, input.valueChange, 3, $scope0_reason, 0)}${_attr("name", input.name, $scope0_id, "#input/0", $scope0_reason, 1)}>${_el_mark($scope0_id, "#input/0")}`);
	_script($scope0_id, "__tests__/tags/text-field.marko_0");
	_patch_render($scope0_id, "__tests__/tags/text-field.marko_0_input_value#4_input_valueChange#5/setup", (($fg__input_value ? " input_value" : "") + ($fg__input_valueChange ? " input_valueChange" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_value: _write_if($scope0_reason, 3) && $ui__input_value__OR__input_valueChange && input.value,
		input_valueChange: $ui__input_value__OR__input_valueChange && input.valueChange
	}, "__tests__/tags/text-field.marko", 0, {
		input_value: ["input.value"],
		input_valueChange: ["input.valueChange"],
		"ControlledHandler:#input/0": ["valueChange"]
	}) || ($fg__input_value && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_value", input.value, !_server_guard($scope0_reason, 2)), $fg__input_valueChange && $ui__input_value__OR__input_valueChange && _patch_write($scope0_id, "PatchMarkedWrite:input_valueChange", input.valueChange, !_server_guard($scope0_reason, 3)));
});

// tags/choice-fields.marko
const $template$1 = "<input type=checkbox name=wagree><input type=radio name=wsize><input type=radio name=wsize><select name=wcolor><option value=red>red</option><option value=blue>blue</option></select>";
const $walks$1 = " b b b b";
const $setup$1 = [[], ["__tests__/tags/choice-fields.marko_0"]];
_shells({ "__tests__/tags/choice-fields.marko": "__tests__/tags/choice-fields.marko !__tests__/tags/choice-fields.marko_0; b b b ;<input type=checkbox name=wagree><input type=radio name=wsize><input type=radio name=wsize><select name=wcolor><option value=red>red</option><option value=blue>blue</option></select>" });
var choice_fields_default = _template("__tests__/tags/choice-fields.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_agree__OR__input_agreeChange = _unfilled_if($scope0_reason, 0), $ui__input_size__OR__input_sizeChange = _unfilled_if($scope0_reason, 1), $ui__input_color__OR__input_colorChange = _unfilled_if($scope0_reason, 2), $fg__input_agree = _filled_guard($scope0_reason, 3), $fg__input_agreeChange = _filled_guard($scope0_reason, 4), $fg__input_size = _filled_guard($scope0_reason, 5), $fg__input_sizeChange = _filled_guard($scope0_reason, 6), $fg__input_color = _filled_guard($scope0_reason, 7), $fg__input_colorChange = _filled_guard($scope0_reason, 8);
	const $scope0_id = _scope_id();
	_html(`<input${_attr_input_checked($scope0_id, "#input/0", input.agree, input.agreeChange, 3, $scope0_reason, 0)} type=checkbox name=wagree>${_el_mark($scope0_id, "#input/0")}<input${_attr_input_checkedValue($scope0_id, "#input/1", input.size, input.sizeChange, "s", 3, $scope0_reason, 1)} type=radio name=wsize>${_el_mark($scope0_id, "#input/1")}<input${_attr_input_checkedValue($scope0_id, "#input/2", input.size, input.sizeChange, "m", 3, $scope0_reason, 1)} type=radio name=wsize>${_el_mark($scope0_id, "#input/2")}`);
	_attr_select_value($scope0_id, "#select/3", input.color, input.colorChange, () => {
		_html(`<select name=wcolor><option${_attr_option_value("red")}>red</option><option${_attr_option_value("blue")}>blue</option></select>`);
	}, 3, $scope0_reason, 2);
	_html(_el_mark($scope0_id, "#select/3"));
	_script($scope0_id, "__tests__/tags/choice-fields.marko_0");
	_patch_render($scope0_id, "__tests__/tags/choice-fields.marko_0_input_agree#6_input_agreeChange#7/setup", (($fg__input_agree ? " input_agree" : "") + ($fg__input_agreeChange ? " input_agreeChange" : "")).slice(1), $scope0_reason, 0);
	_patch_render($scope0_id, "__tests__/tags/choice-fields.marko_0_input_size#9_input_sizeChange#10/setup", (($fg__input_size ? " input_size" : "") + ($fg__input_sizeChange ? " input_sizeChange" : "")).slice(1), $scope0_reason, 1);
	_patch_render($scope0_id, "__tests__/tags/choice-fields.marko_0_input_color#12_input_colorChange#13/setup", (($fg__input_color ? " input_color" : "") + ($fg__input_colorChange ? " input_colorChange" : "")).slice(1), $scope0_reason, 2);
	_scope($scope0_id, {
		input_agree: _write_if($scope0_reason, 4) && $ui__input_agree__OR__input_agreeChange && input.agree,
		input_agreeChange: $ui__input_agree__OR__input_agreeChange && input.agreeChange,
		input_size: _write_if($scope0_reason, 6) && $ui__input_size__OR__input_sizeChange && input.size,
		input_sizeChange: $ui__input_size__OR__input_sizeChange && input.sizeChange,
		input_color: _write_if($scope0_reason, 8) && $ui__input_color__OR__input_colorChange && input.color,
		input_colorChange: $ui__input_color__OR__input_colorChange && input.colorChange
	}, "__tests__/tags/choice-fields.marko", 0, {
		input_agree: ["input.agree"],
		input_agreeChange: ["input.agreeChange"],
		input_size: ["input.size"],
		input_sizeChange: ["input.sizeChange"],
		input_color: ["input.color"],
		input_colorChange: ["input.colorChange"],
		"ControlledHandler:#input/0": ["checkedChange"],
		"ControlledHandler:#input/1": ["checkedValueChange"],
		"ControlledHandler:#input/2": ["checkedValueChange"],
		"ControlledHandler:#select/3": ["valueChange"]
	}) || ($fg__input_agree && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_agree", input.agree, !_server_guard($scope0_reason, 3)), $fg__input_agreeChange && $ui__input_agree__OR__input_agreeChange && _patch_write($scope0_id, "PatchMarkedWrite:input_agreeChange", input.agreeChange, !_server_guard($scope0_reason, 4)), $fg__input_size && _unfilled_if($scope0_reason, 6) && _patch_write($scope0_id, "PatchMarkedWrite:input_size", input.size, !_server_guard($scope0_reason, 5)), $fg__input_sizeChange && $ui__input_size__OR__input_sizeChange && _patch_write($scope0_id, "PatchMarkedWrite:input_sizeChange", input.sizeChange, !_server_guard($scope0_reason, 6)), $fg__input_color && _unfilled_if($scope0_reason, 8) && _patch_write($scope0_id, "PatchMarkedWrite:input_color", input.color, !_server_guard($scope0_reason, 7)), $fg__input_colorChange && $ui__input_color__OR__input_colorChange && _patch_write($scope0_id, "PatchMarkedWrite:input_colorChange", input.colorChange, !_server_guard($scope0_reason, 8)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<form method=POST action=/save><input name=plain>${_w0}${_w1}<input name=text><input type=checkbox name=agree><input type=radio name=size><input type=radio name=size><select name=color><option value=red>red</option><option value=blue>blue</option></select><input name=note><button>save</button><button type=reset>reset</button></form><a href=/other>other</a><p><!> <!> <!> <!> <!></p>`)($template$2, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `D b/${_w0}&/${_w1}& b b b b b lbD%c%c%c%c%l`)(" b", $walks$1);
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/1>", $setup$2],
	["#childScope/2>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => `D b/${_w0}&/${_w1}& b b b b b lbD%c%c%c%c%l`)(" b", $walks$1)};${((_w0, _w1) => `<form method=POST action=/save><input name=plain>${_w0}${_w1}<input name=text><input type=checkbox name=agree><input type=radio name=size><input type=radio name=size><select name=color><option value=red>red</option><option value=blue>blue</option></select><input name=note><button>save</button><button type=reset>reset</button></form><a href=/other>other</a><p><!> <!> <!> <!> <!></p>`)($template$2, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_wrapped = _updates_from($scope0_reason, 6), $uf__input_agree = _updates_from($scope0_reason, 1), $uf__input_size = _updates_from($scope0_reason, 2), $uf__input_color = _updates_from($scope0_reason, 3), $cg__input_size = _client_guard($scope0_reason, 2), $cg__input_text = _client_guard($scope0_reason, 0), $cg__input_agree = _client_guard($scope0_reason, 1), $cg__input_color = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let text = input.text;
	let agree = input.agree;
	let size = input.size;
	const $checkedValueChange = _resume_scoped((_new_size) => size = _new_size, "__tests__/template.marko_0/checkedValueChange2", $scope0_id);
	let color = input.color;
	let note = input.note;
	_html(`<form method=POST action=/save><input${_attr_input_value($scope0_id, "#input/0", input.plain, 0, 1, $scope0_reason, 5)} name=plain>${_el_mark($scope0_id, "#input/0", _write_guard($scope0_reason, 5))}`);
	_set_scope_reason($uf__input_wrapped << 1 | $uf__input_wrapped << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	text_field_default({
		name: "wrapped",
		value: input.wrapped
	});
	_patch_child_end();
	_set_scope_reason($uf__input_agree << 1 | $uf__input_size << 3 | $uf__input_color << 5 | $uf__input_agree << 7 | $uf__input_size << 11 | $uf__input_color << 15);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/2", 1);
	choice_fields_default({
		agree: input.agree,
		size: input.size,
		color: input.color
	});
	_patch_child_end();
	_html(`<input${_attr_input_value($scope0_id, "#input/3", text, _resume_scoped((_new_text) => text = _new_text, "__tests__/template.marko_0/valueChange", $scope0_id), 3, $cg__input_text << 1, 0)} name=text>${_el_mark($scope0_id, "#input/3")}<input${_attr_input_checked($scope0_id, "#input/4", agree, _resume_scoped((_new_agree) => agree = _new_agree, "__tests__/template.marko_0/checkedChange", $scope0_id), 3, $cg__input_agree << 1, 0)} type=checkbox name=agree>${_el_mark($scope0_id, "#input/4")}<input${_attr_input_checkedValue($scope0_id, "#input/5", size, $checkedValueChange, "s", 3, $cg__input_size << 1, 0)} type=radio name=size>${_el_mark($scope0_id, "#input/5")}<input${_attr_input_checkedValue($scope0_id, "#input/6", size, $checkedValueChange, "m", 3, $cg__input_size << 1, 0)} type=radio name=size>${_el_mark($scope0_id, "#input/6")}`);
	_attr_select_value($scope0_id, "#select/7", color, _resume_scoped((_new_color) => color = _new_color, "__tests__/template.marko_0/valueChange2", $scope0_id), () => {
		_html(`<select name=color><option${_attr_option_value("red")}>red</option><option${_attr_option_value("blue")}>blue</option></select>`);
	}, 3, $cg__input_color << 1, 0);
	_html(`${_el_mark($scope0_id, "#select/7")}<input${_attr_input_value($scope0_id, "#input/8", note, _resume_scoped((_new_note) => note = _new_note, "__tests__/template.marko_0/valueChange3", $scope0_id))} name=note>${_el_mark($scope0_id, "#input/8")}<button>save</button><button type=reset>reset</button></form><a href=/other>other</a><p>${_text_mark($scope0_id, "#text/9", text, 1, $cg__input_text << 1, 0)} ${_text_mark($scope0_id, "#text/10", agree, 2, $cg__input_agree << 1, 0)} ${_text_mark($scope0_id, "#text/11", size, 2, $cg__input_size << 1, 0)} ${_text_mark($scope0_id, "#text/12", color, 2, $cg__input_color << 1, 0)} ${_text_mark($scope0_id, "#text/13", note, 2)}</p>`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_write($scope0_id, "PatchWrite:$checkedValueChange", $checkedValueChange, 1);
	$cg__input_size && _patch_render($scope0_id, "__tests__/template.marko_0_size#25_$checkedValueChange#26/setup");
	_patch_let($scope0_id, "__tests__/template.marko_0_note#29/fill", note, 1, $scope0_reason, 4);
	_scope($scope0_id, {
		$checkedValueChange,
		note,
		"#childScope/1": _existing_scope($childScope),
		"#childScope/2": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		$checkedValueChange: 0,
		note: "5:8",
		"ControlledHandler:#input/3": ["valueChange"],
		"ControlledHandler:#input/4": ["checkedChange"],
		"ControlledHandler:#input/5": ["checkedValueChange"],
		"ControlledHandler:#input/6": ["checkedValueChange"],
		"ControlledHandler:#select/7": ["valueChange"],
		"ControlledHandler:#input/8": ["valueChange"]
	});
}, 1);
