// tags/text-field.marko
var text_field_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input${_attr_input_value($scope0_id, "a", input.value, input.valueChange)}${_attr("name", input.name)}>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "c0");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && input.value,
		f: _write_if($scope0_reason, 0) && input.valueChange
	});
});

// tags/choice-fields.marko
var choice_fields_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input${_attr_input_checked($scope0_id, "a", input.agree, input.agreeChange)} type=checkbox name=wagree>${_el_mark($scope0_id, "a")}<input${_attr_input_checkedValue($scope0_id, "b", input.size, input.sizeChange, "s")} type=radio name=wsize>${_el_mark($scope0_id, "b")}<input${_attr_input_checkedValue($scope0_id, "c", input.size, input.sizeChange, "m")} type=radio name=wsize>${_el_mark($scope0_id, "c")}`);
	_attr_select_value($scope0_id, "d", input.color, input.colorChange, () => {
		_html(`<select name=wcolor><option${_attr_option_value("red")}>red</option><option${_attr_option_value("blue")}>blue</option></select>`);
	});
	_html(_el_mark($scope0_id, "d"));
	_script($scope0_id, "b0");
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 3) && input.agree,
		h: _write_if($scope0_reason, 0) && input.agreeChange,
		j: _write_if($scope0_reason, 4) && input.size,
		k: _write_if($scope0_reason, 1) && input.sizeChange,
		m: _write_if($scope0_reason, 5) && input.color,
		n: _write_if($scope0_reason, 2) && input.colorChange
	});
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let text = input.text;
	let agree = input.agree;
	let size = input.size;
	const $checkedValueChange = _resume_scoped((_new_size) => size = _new_size, "a0", $scope0_id);
	let color = input.color;
	_html(`<form method=POST action=/save><input${_attr_input_value($scope0_id, "a", input.plain)} name=plain>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 4))}`);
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
	_html(`<input${_attr_input_value($scope0_id, "d", text, _resume_scoped((_new_text) => text = _new_text, "a1", $scope0_id))} name=text>${_el_mark($scope0_id, "d")}<input${_attr_input_checked($scope0_id, "e", agree, _resume_scoped((_new_agree) => agree = _new_agree, "a2", $scope0_id))} type=checkbox name=agree>${_el_mark($scope0_id, "e")}<input${_attr_input_checkedValue($scope0_id, "f", size, $checkedValueChange, "s")} type=radio name=size>${_el_mark($scope0_id, "f")}<input${_attr_input_checkedValue($scope0_id, "g", size, $checkedValueChange, "m")} type=radio name=size>${_el_mark($scope0_id, "g")}`);
	_attr_select_value($scope0_id, "h", color, _resume_scoped((_new_color) => color = _new_color, "a3", $scope0_id), () => {
		_html(`<select name=color><option${_attr_option_value("red")}>red</option><option${_attr_option_value("blue")}>blue</option></select>`);
	});
	_html(`${_el_mark($scope0_id, "h")}<button>save</button><button type=reset>reset</button></form><a href=/other>other</a><p>${_text_mark($scope0_id, "i", text)} ${_text_mark($scope0_id, "j", agree, 2)} ${_text_mark($scope0_id, "k", size, 2)} ${_text_mark($scope0_id, "l", color, 2)}</p>`);
	_script($scope0_id, "a4");
	_scope($scope0_id, {
		x: $checkedValueChange,
		b: _write_if($scope0_reason, 5) && _existing_scope($childScope),
		c: _write_if($scope0_reason, 0) && _existing_scope($childScope2)
	});
}, 1);
