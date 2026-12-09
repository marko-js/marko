// tags/check-box.marko
const $template$3 = "<input type=checkbox>";
const $setup$4 = [[], ["b0"]];
_shells({ b: "b !b0; ;<input type=checkbox>" });
var check_box_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input type=checkbox${_attrs_partial(input, { type: 1 }, "a", $scope0_id, "input", 1, $scope0_reason, 0)}>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, {});
});

// tags/pick-list.marko
const $template$2 = "<select></select>";
const $setup$3 = [[], ["c0"]];
_shells({ c: "c !c0; ;<select></select>" });
var pick_list_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $select_input = input;
	_html("<select");
	_attrs_select_value($scope0_id, "a", $select_input, () => {
		_attrs_content($select_input, "a", $scope0_id, "select", 1, 0, 1, $scope0_reason, 0);
		_html("</select>");
	});
	_html(_el_mark($scope0_id, "a"));
	_script($scope0_id, "c0");
	_scope($scope0_id, {});
});

// tags/radio-button.marko
const $template$1 = "<input type=radio>";
const $setup$2 = [[], ["d0"]];
_shells({ d: "d !d0; ;<input type=radio>" });
var radio_button_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input type=radio${_attrs_partial(input, { type: 1 }, "a", $scope0_id, "input", 1, $scope0_reason, 0)}>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "d0");
	_scope($scope0_id, {});
});

// tags/text-field.marko
const $template = "<input>";
const $setup$1 = [[], ["e0"]];
_shells({ e: "e !e0; ;<input>" });
var text_field_default = _template("e", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input${_attrs(input, "a", $scope0_id, "input", 1, $scope0_reason, 0)}>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "e0");
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$4],
	["b>", $setup$3],
	["d>", $setup$1],
	["e>", $setup$1],
	["f>", $setup$1]
];
_shells({
	a4: "a4,<option value=new>New</option><option value=old>Old</option><option value=top>Top</option>",
	a: [$setup, `;${((_w0, _w1, _w2, _w3, _w4) => `D/${_w0}&/${_w1}&%b/${_w2}&/${_w3}&/${_w4}&lD%c%c%c%l`)(" b", " b", " b", " b", " b")};${((_w0, _w1, _w2, _w3, _w4) => `<form>${_w0}${_w1}<!>${_w2}${_w3}${_w4}</form><p><!> <!> <!> <!></p>`)($template$3, $template$2, $template, $template, $template)}`],
	a5: [[
		["a9"],
		[],
		["a>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b")};${$template$1}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_plain = _updates_from($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let on = input.on;
	let sort = input.sort;
	let size = input.size;
	let seen = "";
	_html("<form>");
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	check_box_default({
		name: "on",
		checked: on,
		checkedChange: _resume_scoped((_new_on) => on = _new_on, "a0", $scope0_id)
	});
	_patch_child_end();
	_set_scope_reason(2);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	pick_list_default({
		name: "sort",
		value: sort,
		valueChange: _resume_scoped((_new_sort) => sort = _new_sort, "a1", $scope0_id),
		content: _content("a4", () => {
			_scope_reason();
			_scope_id();
			_html(`<option${_attr_option_value("new")}>New</option><option${_attr_option_value("old")}>Old</option><option${_attr_option_value("top")}>Top</option>`);
		}, $scope0_id, 0)
	});
	_patch_child_end();
	_for_of([
		"s",
		"m",
		"l"
	], (value) => {
		const $scope1_id = _scope_id();
		_set_scope_reason(2);
		const $childScope3 = _peek_scope_id($scope1_id, "a", 2);
		radio_button_default({
			name: "size",
			value,
			checkedValue: size,
			checkedValueChange: _resume_scoped((_new_size) => size = _new_size, "a2", $scope1_id)
		});
		_patch_child_end();
		_patch_write($scope1_id, "wc", value, 1);
		_scope($scope1_id, {
			c: value,
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope3)
		});
	}, 0, $scope0_id, "c", 1, 1, 1, 0, 0, "a5", 0, 0);
	_set_scope_reason($uf__input_plain << 1);
	const $childScope4 = _peek_scope_id($scope0_id, "d", 3);
	text_field_default({
		name: "plain",
		value: input.plain
	});
	_patch_child_end();
	_set_scope_reason(2);
	const $childScope5 = _peek_scope_id($scope0_id, "e", 4);
	text_field_default({
		name: "shown",
		value: sort
	});
	_patch_child_end();
	_set_scope_reason($uf__input_plain << 1);
	const $childScope6 = _peek_scope_id($scope0_id, "f", 5);
	text_field_default({
		name: "heard",
		value: input.plain,
		valueChange: _bind_resume((next) => {
			seen = next;
		}, "a3", $scope0_id)
	});
	_patch_child_end();
	_html(`</form><p>${_text_mark($scope0_id, "g", String(on))} ${_text_mark($scope0_id, "h", sort, 2)} ${_text_mark($scope0_id, "i", size, 2)} ${_text_mark($scope0_id, "j", seen, 2, 0, 0)}</p>`);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a6", on);
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a7", sort);
	_filled_guard($scope0_reason, 2) && _patch_let($scope0_id, "a8", size);
	_scope($scope0_id, {
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2),
		d: _existing_scope($childScope4),
		e: _existing_scope($childScope5),
		f: _existing_scope($childScope6)
	});
}, 1);
