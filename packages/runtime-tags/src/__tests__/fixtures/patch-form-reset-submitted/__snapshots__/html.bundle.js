// tags/text-field.marko
const $template$1 = "<input>";
const $setup$2 = [[], ["c0"]];
_shells({ c: "c !c0; ;<input>" });
var text_field_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_value__OR__input_valueChange = _unfilled_if($scope0_reason, 0), $fg__input_value = _filled_guard($scope0_reason, 2), $fg__input_valueChange = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	_html(`<input${_attr_input_value($scope0_id, "a", input.value, input.valueChange, 3, $scope0_reason, 0)}${_attr("name", input.name, $scope0_id, "a", $scope0_reason, 1)}>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "c0");
	_patch_render($scope0_id, "c1", (($fg__input_value ? " e" : "") + ($fg__input_valueChange ? " f" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 3) && $ui__input_value__OR__input_valueChange && input.value,
		f: $ui__input_value__OR__input_valueChange && input.valueChange
	}) || ($fg__input_value && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xe", input.value, !_server_guard($scope0_reason, 2)), $fg__input_valueChange && $ui__input_value__OR__input_valueChange && _patch_write($scope0_id, "xf", input.valueChange, !_server_guard($scope0_reason, 3)));
});

// tags/choice-fields.marko
const $template = "<input type=checkbox name=wagree><input type=radio name=wsize><input type=radio name=wsize><select name=wcolor><option value=red>red</option><option value=blue>blue</option></select>";
const $walks = " b b b b";
const $setup$1 = [[], ["b0"]];
_shells({ b: "b !b0; b b b ;<input type=checkbox name=wagree><input type=radio name=wsize><input type=radio name=wsize><select name=wcolor><option value=red>red</option><option value=blue>blue</option></select>" });
var choice_fields_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_agree__OR__input_agreeChange = _unfilled_if($scope0_reason, 0), $ui__input_size__OR__input_sizeChange = _unfilled_if($scope0_reason, 1), $ui__input_color__OR__input_colorChange = _unfilled_if($scope0_reason, 2), $fg__input_agree = _filled_guard($scope0_reason, 3), $fg__input_agreeChange = _filled_guard($scope0_reason, 4), $fg__input_size = _filled_guard($scope0_reason, 5), $fg__input_sizeChange = _filled_guard($scope0_reason, 6), $fg__input_color = _filled_guard($scope0_reason, 7), $fg__input_colorChange = _filled_guard($scope0_reason, 8);
	const $scope0_id = _scope_id();
	_html(`<input${_attr_input_checked($scope0_id, "a", input.agree, input.agreeChange, 3, $scope0_reason, 0)} type=checkbox name=wagree>${_el_mark($scope0_id, "a")}<input${_attr_input_checkedValue($scope0_id, "b", input.size, input.sizeChange, "s", 3, $scope0_reason, 1)} type=radio name=wsize>${_el_mark($scope0_id, "b")}<input${_attr_input_checkedValue($scope0_id, "c", input.size, input.sizeChange, "m", 3, $scope0_reason, 1)} type=radio name=wsize>${_el_mark($scope0_id, "c")}`);
	_attr_select_value($scope0_id, "d", input.color, input.colorChange, () => {
		_html(`<select name=wcolor><option${_attr_option_value("red")}>red</option><option${_attr_option_value("blue")}>blue</option></select>`);
	}, 3, $scope0_reason, 2);
	_html(_el_mark($scope0_id, "d"));
	_script($scope0_id, "b0");
	_patch_render($scope0_id, "b1", (($fg__input_agree ? " g" : "") + ($fg__input_agreeChange ? " h" : "")).slice(1), $scope0_reason, 0);
	_patch_render($scope0_id, "b2", (($fg__input_size ? " j" : "") + ($fg__input_sizeChange ? " k" : "")).slice(1), $scope0_reason, 1);
	_patch_render($scope0_id, "b3", (($fg__input_color ? " m" : "") + ($fg__input_colorChange ? " n" : "")).slice(1), $scope0_reason, 2);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 4) && $ui__input_agree__OR__input_agreeChange && input.agree,
		h: $ui__input_agree__OR__input_agreeChange && input.agreeChange,
		j: _write_if($scope0_reason, 6) && $ui__input_size__OR__input_sizeChange && input.size,
		k: $ui__input_size__OR__input_sizeChange && input.sizeChange,
		m: _write_if($scope0_reason, 8) && $ui__input_color__OR__input_colorChange && input.color,
		n: $ui__input_color__OR__input_colorChange && input.colorChange
	}) || ($fg__input_agree && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "xg", input.agree, !_server_guard($scope0_reason, 3)), $fg__input_agreeChange && $ui__input_agree__OR__input_agreeChange && _patch_write($scope0_id, "xh", input.agreeChange, !_server_guard($scope0_reason, 4)), $fg__input_size && _unfilled_if($scope0_reason, 6) && _patch_write($scope0_id, "xj", input.size, !_server_guard($scope0_reason, 5)), $fg__input_sizeChange && $ui__input_size__OR__input_sizeChange && _patch_write($scope0_id, "xk", input.sizeChange, !_server_guard($scope0_reason, 6)), $fg__input_color && _unfilled_if($scope0_reason, 8) && _patch_write($scope0_id, "xm", input.color, !_server_guard($scope0_reason, 7)), $fg__input_colorChange && $ui__input_color__OR__input_colorChange && _patch_write($scope0_id, "xn", input.colorChange, !_server_guard($scope0_reason, 8)));
});

// template.marko
const $setup = [
	[],
	["a5"],
	["b>", $setup$2],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => `D b/${_w0}&/${_w1}& b b b b b lbD%c%c%c%c%l`)(" b", $walks)};${((_w0, _w1) => `<form method=POST action=/save><input name=plain>${_w0}${_w1}<input name=text><input type=checkbox name=agree><input type=radio name=size><input type=radio name=size><select name=color><option value=red>red</option><option value=blue>blue</option></select><input name=note><button>save</button><button type=reset>reset</button></form><a href=/other>other</a><p><!> <!> <!> <!> <!></p>`)($template$1, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_wrapped = _updates_from($scope0_reason, 6), $uf__input_agree = _updates_from($scope0_reason, 1), $uf__input_size = _updates_from($scope0_reason, 2), $uf__input_color = _updates_from($scope0_reason, 3), $cg__input_size = _client_guard($scope0_reason, 2), $cg__input_text = _client_guard($scope0_reason, 0), $cg__input_agree = _client_guard($scope0_reason, 1), $cg__input_color = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let text = input.text;
	let agree = input.agree;
	let size = input.size;
	const $checkedValueChange = _resume_scoped((_new_size) => size = _new_size, "a0", $scope0_id);
	let color = input.color;
	let note = input.note;
	_html(`<form method=POST action=/save><input${_attr_input_value($scope0_id, "a", input.plain, 0, 1, $scope0_reason, 5)} name=plain>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 5))}`);
	_set_scope_reason($uf__input_wrapped << 1 | $uf__input_wrapped << 5);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	text_field_default({
		name: "wrapped",
		value: input.wrapped
	});
	_patch_child_end();
	_set_scope_reason($uf__input_agree << 1 | $uf__input_size << 3 | $uf__input_color << 5 | $uf__input_agree << 7 | $uf__input_size << 11 | $uf__input_color << 15);
	const $childScope2 = _peek_scope_id($scope0_id, "c", 1);
	choice_fields_default({
		agree: input.agree,
		size: input.size,
		color: input.color
	});
	_patch_child_end();
	_html(`<input${_attr_input_value($scope0_id, "d", text, _resume_scoped((_new_text) => text = _new_text, "a1", $scope0_id), 3, $cg__input_text << 1, 0)} name=text>${_el_mark($scope0_id, "d")}<input${_attr_input_checked($scope0_id, "e", agree, _resume_scoped((_new_agree) => agree = _new_agree, "a2", $scope0_id), 3, $cg__input_agree << 1, 0)} type=checkbox name=agree>${_el_mark($scope0_id, "e")}<input${_attr_input_checkedValue($scope0_id, "f", size, $checkedValueChange, "s", 3, $cg__input_size << 1, 0)} type=radio name=size>${_el_mark($scope0_id, "f")}<input${_attr_input_checkedValue($scope0_id, "g", size, $checkedValueChange, "m", 3, $cg__input_size << 1, 0)} type=radio name=size>${_el_mark($scope0_id, "g")}`);
	_attr_select_value($scope0_id, "h", color, _resume_scoped((_new_color) => color = _new_color, "a3", $scope0_id), () => {
		_html(`<select name=color><option${_attr_option_value("red")}>red</option><option${_attr_option_value("blue")}>blue</option></select>`);
	}, 3, $cg__input_color << 1, 0);
	_html(`${_el_mark($scope0_id, "h")}<input${_attr_input_value($scope0_id, "i", note, _resume_scoped((_new_note) => note = _new_note, "a4", $scope0_id))} name=note>${_el_mark($scope0_id, "i")}<button>save</button><button type=reset>reset</button></form><a href=/other>other</a><p>${_text_mark($scope0_id, "j", text, 1, $cg__input_text << 1, 0)} ${_text_mark($scope0_id, "k", agree, 2, $cg__input_agree << 1, 0)} ${_text_mark($scope0_id, "l", size, 2, $cg__input_size << 1, 0)} ${_text_mark($scope0_id, "m", color, 2, $cg__input_color << 1, 0)} ${_text_mark($scope0_id, "n", note, 2)}</p>`);
	_script($scope0_id, "a5");
	_patch_write($scope0_id, "wa0", $checkedValueChange, 1);
	$cg__input_size && _patch_render($scope0_id, "a6");
	_patch_let($scope0_id, "a7", note, 1, $scope0_reason, 4);
	_scope($scope0_id, {
		a0: $checkedValueChange,
		a3: note,
		b: _existing_scope($childScope),
		c: _existing_scope($childScope2)
	});
}, 1);
