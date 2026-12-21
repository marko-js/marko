// tags/check-box.marko
const $template$4 = "<input type=checkbox>";
const $walks$4 = " b";
const $setup$4 = [[], ["__tests__/tags/check-box.marko/effect/input#0"]];
_shells({ "__tests__/tags/check-box.marko": "__tests__/tags/check-box.marko !__tests__/tags/check-box.marko/effect/input#0; ;<input type=checkbox>" });
var check_box_default = _template("__tests__/tags/check-box.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input type=checkbox${_attrs_partial(input, { type: 1 }, "#input/0", $scope0_id, "input", 1, $scope0_reason, 0)}>${_el_mark($scope0_id, "#input/0")}`);
	_script($scope0_id, "__tests__/tags/check-box.marko/effect/input#0");
	_scope($scope0_id, {}, "__tests__/tags/check-box.marko", 0, {
		"ControlledHandler:#input/0": ["...input", "1:11"],
		"EventAttributes:#input/0": ["...input", "1:11"]
	});
});

// tags/pick-list.marko
const $template$3 = "<select></select>";
const $walks$3 = " b";
const $setup$3 = [[], ["__tests__/tags/pick-list.marko/effect/input#0"]];
_shells({ "__tests__/tags/pick-list.marko": "__tests__/tags/pick-list.marko !__tests__/tags/pick-list.marko/effect/input#0; ;<select></select>" });
var pick_list_default = _template("__tests__/tags/pick-list.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $select_input = input;
	_html("<select");
	_attrs_select_value($scope0_id, "#select/0", $select_input, () => {
		_attrs_content($select_input, "#select/0", $scope0_id, "select", 1, 0, 1, $scope0_reason, 0);
		_html("</select>");
	});
	_html(_el_mark($scope0_id, "#select/0"));
	_script($scope0_id, "__tests__/tags/pick-list.marko/effect/input#0");
	_scope($scope0_id, {}, "__tests__/tags/pick-list.marko", 0, {
		"ControlledHandler:#select/0": ["...input", "1:12"],
		"EventAttributes:#select/0": ["...input", "1:12"]
	});
});

// tags/radio-button.marko
const $template$2 = "<input type=radio>";
const $walks$2 = " b";
const $setup$2 = [[], ["__tests__/tags/radio-button.marko/effect/input#0"]];
_shells({ "__tests__/tags/radio-button.marko": "__tests__/tags/radio-button.marko !__tests__/tags/radio-button.marko/effect/input#0; ;<input type=radio>" });
var radio_button_default = _template("__tests__/tags/radio-button.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input type=radio${_attrs_partial(input, { type: 1 }, "#input/0", $scope0_id, "input", 1, $scope0_reason, 0)}>${_el_mark($scope0_id, "#input/0")}`);
	_script($scope0_id, "__tests__/tags/radio-button.marko/effect/input#0");
	_scope($scope0_id, {}, "__tests__/tags/radio-button.marko", 0, {
		"ControlledHandler:#input/0": ["...input", "1:11"],
		"EventAttributes:#input/0": ["...input", "1:11"]
	});
});

// tags/text-field.marko
const $template$1 = "<input>";
const $walks$1 = " b";
const $setup$1 = [[], ["__tests__/tags/text-field.marko/effect/input#0"]];
_shells({ "__tests__/tags/text-field.marko": "__tests__/tags/text-field.marko !__tests__/tags/text-field.marko/effect/input#0; ;<input>" });
var text_field_default = _template("__tests__/tags/text-field.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input${_attrs(input, "#input/0", $scope0_id, "input", 1, $scope0_reason, 0)}>${_el_mark($scope0_id, "#input/0")}`);
	_script($scope0_id, "__tests__/tags/text-field.marko/effect/input#0");
	_scope($scope0_id, {}, "__tests__/tags/text-field.marko", 0, {
		"ControlledHandler:#input/0": ["...input", "1:11"],
		"EventAttributes:#input/0": ["...input", "1:11"]
	});
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4) => `<form>${_w0}${_w1}<!>${_w2}${_w3}${_w4}</form><p><!> <!> <!> <!></p>`)($template$4, $template$3, $template$1, $template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4) => `D/${_w0}&/${_w1}&%b/${_w2}&/${_w3}&/${_w4}&lD%c%c%c%l`)(" b", " b", " b", " b", " b");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$4],
	["#childScope/1>", $setup$3],
	["#childScope/3>", $setup$1],
	["#childScope/4>", $setup$1],
	["#childScope/5>", $setup$1]
];
_shells({
	"__tests__/template.marko/content#4": "__tests__/template.marko/content#4,<option value=new>New</option><option value=old>Old</option><option value=top>Top</option>",
	"__tests__/template.marko": [$setup, `;${((_w0, _w1, _w2, _w3, _w4) => `D/${_w0}&/${_w1}&%b/${_w2}&/${_w3}&/${_w4}&lD%c%c%c%l`)(" b", " b", " b", " b", " b")};${((_w0, _w1, _w2, _w3, _w4) => `<form>${_w0}${_w1}<!>${_w2}${_w3}${_w4}</form><p><!> <!> <!> <!></p>`)($template$4, $template$3, $template$1, $template$1, $template$1)}`],
	"__tests__/template.marko/shell#8": [[
		["__tests__/template.marko/setup/size+value#9"],
		[],
		["#childScope/0>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b")};${$template$2}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_plain = _updates_from($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let on = input.on;
	let sort = input.sort;
	let size = input.size;
	let seen = "";
	_html("<form>");
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	check_box_default({
		name: "on",
		checked: on,
		checkedChange: _resume_scoped((_new_on) => on = _new_on, "__tests__/template.marko/fn/$checkedChange#0", $scope0_id)
	});
	_patch_child_end();
	_set_scope_reason(2);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 1);
	pick_list_default({
		name: "sort",
		value: sort,
		valueChange: _resume_scoped((_new_sort) => sort = _new_sort, "__tests__/template.marko/fn/$valueChange#1", $scope0_id),
		content: _content("__tests__/template.marko/content#4", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<option${_attr_option_value("new")}>New</option><option${_attr_option_value("old")}>Old</option><option${_attr_option_value("top")}>Top</option>`);
		}, $scope0_id, 1)
	});
	_patch_child_end();
	_for_of([
		"s",
		"m",
		"l"
	], (value) => {
		const $scope1_id = _scope_id();
		_set_scope_reason(2);
		const $childScope3 = _peek_scope_id($scope1_id, "#childScope/0", 2);
		radio_button_default({
			name: "size",
			value,
			checkedValue: size,
			checkedValueChange: _resume_scoped((_new_size) => size = _new_size, "__tests__/template.marko/fn/$checkedValueChange#2", $scope1_id)
		});
		_patch_child_end();
		_patch_write($scope1_id, "PatchWrite:value", value, 1);
		_scope($scope1_id, {
			value,
			_: _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope3)
		}, "__tests__/template.marko", "12:4", { value: "12:8" });
	}, 0, $scope0_id, "#text/2", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#8", 0, 0);
	_set_scope_reason($uf__input_plain << 1);
	const $childScope4 = _peek_scope_id($scope0_id, "#childScope/3", 3);
	text_field_default({
		name: "plain",
		value: input.plain
	});
	_patch_child_end();
	_set_scope_reason(2);
	const $childScope5 = _peek_scope_id($scope0_id, "#childScope/4", 4);
	text_field_default({
		name: "shown",
		value: sort
	});
	_patch_child_end();
	_set_scope_reason($uf__input_plain << 1);
	const $childScope6 = _peek_scope_id($scope0_id, "#childScope/5", 5);
	text_field_default({
		name: "heard",
		value: input.plain,
		valueChange: _bind_resume((next) => {
			seen = next;
		}, "__tests__/template.marko/fn/$valueChange2#3", $scope0_id)
	});
	_patch_child_end();
	_html(`</form><p>${_text_mark($scope0_id, "#text/6", String(on))} ${_text_mark($scope0_id, "#text/7", sort, 2)} ${_text_mark($scope0_id, "#text/8", size, 2)} ${_text_mark($scope0_id, "#text/9", seen, 2, 0, 0)}</p>`);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko/fill/on#5", on);
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "__tests__/template.marko/fill/sort#6", sort);
	_filled_guard($scope0_reason, 2) && _patch_let($scope0_id, "__tests__/template.marko/fill/size#7", size);
	_scope($scope0_id, {
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2),
		"#childScope/3": _existing_scope($childScope4),
		"#childScope/4": _existing_scope($childScope5),
		"#childScope/5": _existing_scope($childScope6)
	}, "__tests__/template.marko", 0);
}, 1);
