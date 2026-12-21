// tags/text-field.marko
var text_field_default = _template("__tests__/tags/text-field.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input${_attr_input_value($scope0_id, "#input/0", input.value, input.valueChange)}${_attr("name", input.name)}>${_el_mark($scope0_id, "#input/0")}`);
	_script($scope0_id, "__tests__/tags/text-field.marko/effect#0");
	_scope($scope0_id, {
		input_value: _write_if($scope0_reason, 1) && input.value,
		input_valueChange: _write_if($scope0_reason, 0) && input.valueChange
	}, "__tests__/tags/text-field.marko", 0, {
		input_value: ["input.value"],
		input_valueChange: ["input.valueChange"],
		"ControlledHandler:#input/0": ["valueChange"]
	});
});

// tags/choice-fields.marko
var choice_fields_default = _template("__tests__/tags/choice-fields.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input${_attr_input_checked($scope0_id, "#input/0", input.agree, input.agreeChange)} type=checkbox name=wagree>${_el_mark($scope0_id, "#input/0")}<input${_attr_input_checkedValue($scope0_id, "#input/1", input.size, input.sizeChange, "s")} type=radio name=wsize>${_el_mark($scope0_id, "#input/1")}<input${_attr_input_checkedValue($scope0_id, "#input/2", input.size, input.sizeChange, "m")} type=radio name=wsize>${_el_mark($scope0_id, "#input/2")}`);
	_attr_select_value($scope0_id, "#select/3", input.color, input.colorChange, () => {
		_html(`<select name=wcolor><option${_attr_option_value("red")}>red</option><option${_attr_option_value("blue")}>blue</option></select>`);
	});
	_html(_el_mark($scope0_id, "#select/3"));
	_script($scope0_id, "__tests__/tags/choice-fields.marko/effect#0");
	_scope($scope0_id, {
		input_agree: _write_if($scope0_reason, 3) && input.agree,
		input_agreeChange: _write_if($scope0_reason, 0) && input.agreeChange,
		input_size: _write_if($scope0_reason, 4) && input.size,
		input_sizeChange: _write_if($scope0_reason, 1) && input.sizeChange,
		input_color: _write_if($scope0_reason, 5) && input.color,
		input_colorChange: _write_if($scope0_reason, 2) && input.colorChange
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
	});
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let text = input.text;
	let agree = input.agree;
	let size = input.size;
	const $checkedValueChange = _resume_scoped((_new_size) => size = _new_size, "__tests__/template.marko/fn/$checkedValueChange2#0", $scope0_id);
	let color = input.color;
	_html(`<form method=POST action=/save><input${_attr_input_value($scope0_id, "#input/0", input.plain)} name=plain>${_el_mark($scope0_id, "#input/0", _write_guard($scope0_reason, 4))}`);
	_set_scope_reason(_write_guard($scope0_reason, 5) << 1);
	const $childScope = _peek_scope_id();
	text_field_default({
		name: "wrapped",
		value: input.wrapped
	});
	_set_scope_reason(_write_guard($scope0_reason, 1) << 1 | _write_guard($scope0_reason, 2) << 3 | _write_guard($scope0_reason, 3) << 5);
	const $childScope2 = _peek_scope_id();
	choice_fields_default({
		agree: input.agree,
		size: input.size,
		color: input.color
	});
	_html(`<input${_attr_input_value($scope0_id, "#input/3", text, _resume_scoped((_new_text) => text = _new_text, "__tests__/template.marko/fn/$valueChange#1", $scope0_id))} name=text>${_el_mark($scope0_id, "#input/3")}<input${_attr_input_checked($scope0_id, "#input/4", agree, _resume_scoped((_new_agree) => agree = _new_agree, "__tests__/template.marko/fn/$checkedChange#2", $scope0_id))} type=checkbox name=agree>${_el_mark($scope0_id, "#input/4")}<input${_attr_input_checkedValue($scope0_id, "#input/5", size, $checkedValueChange, "s")} type=radio name=size>${_el_mark($scope0_id, "#input/5")}<input${_attr_input_checkedValue($scope0_id, "#input/6", size, $checkedValueChange, "m")} type=radio name=size>${_el_mark($scope0_id, "#input/6")}`);
	_attr_select_value($scope0_id, "#select/7", color, _resume_scoped((_new_color) => color = _new_color, "__tests__/template.marko/fn/$valueChange2#3", $scope0_id), () => {
		_html(`<select name=color><option${_attr_option_value("red")}>red</option><option${_attr_option_value("blue")}>blue</option></select>`);
	});
	_html(`${_el_mark($scope0_id, "#select/7")}<button>save</button><button type=reset>reset</button></form><a href=/other>other</a><p>${_text_mark($scope0_id, "#text/8", text)} ${_text_mark($scope0_id, "#text/9", agree, 2)} ${_text_mark($scope0_id, "#text/10", size, 2)} ${_text_mark($scope0_id, "#text/11", color, 2)}</p>`);
	_script($scope0_id, "__tests__/template.marko/effect#4");
	_scope($scope0_id, {
		$checkedValueChange,
		"#childScope/1": _write_if($scope0_reason, 5) && _existing_scope($childScope),
		"#childScope/2": _write_if($scope0_reason, 0) && _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		$checkedValueChange: 0,
		"ControlledHandler:#input/3": ["valueChange"],
		"ControlledHandler:#input/4": ["checkedChange"],
		"ControlledHandler:#input/5": ["checkedValueChange"],
		"ControlledHandler:#input/6": ["checkedValueChange"],
		"ControlledHandler:#select/7": ["valueChange"]
	});
}, 1);
