// tags/check-box.marko
const $template$4 = "<input type=checkbox>";
const $walks$4 = " b";
const $setup$4 = ($_) => {};
const $input__script$3 = _script("__tests__/tags/check-box.marko/effect/input#0", ($scope) => _attrs_script($scope, "#input/0"));
const $input$4 = /*@__PURE__*/ _const("input", ($scope) => {
	_attrs_partial($scope, "#input/0", $scope.input, { type: 1 }, _controllable_input);
	$input__script$3($scope);
});
var check_box_default = /*@__PURE__*/ _template("__tests__/tags/check-box.marko", $template$4, " b", 0, $input$4);

// tags/pick-list.marko
const $template$3 = "<select></select>";
const $walks$3 = " b";
const $setup$3 = ($_) => {};
const $input__script$2 = _script("__tests__/tags/pick-list.marko/effect/input#0", ($scope) => _attrs_script($scope, "#select/0"));
const $input$3 = /*@__PURE__*/ _const("input", ($scope) => {
	_attrs_content($scope, "#select/0", $scope.input, _controllable_select);
	$input__script$2($scope);
});
var pick_list_default = /*@__PURE__*/ _template("__tests__/tags/pick-list.marko", $template$3, " b", 0, $input$3);

// tags/radio-button.marko
const $template$2 = "<input type=radio>";
const $walks$2 = " b";
const $setup$2 = ($_) => {};
const $input__script$1 = _script("__tests__/tags/radio-button.marko/effect/input#0", ($scope) => _attrs_script($scope, "#input/0"));
const $input$2 = /*@__PURE__*/ _const("input", ($scope) => {
	_attrs_partial($scope, "#input/0", $scope.input, { type: 1 }, _controllable_input);
	$input__script$1($scope);
});
var radio_button_default = /*@__PURE__*/ _template("__tests__/tags/radio-button.marko", $template$2, " b", 0, $input$2);

// tags/text-field.marko
const $template$1 = "<input>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $input__script = _script("__tests__/tags/text-field.marko/effect/input#0", ($scope) => _attrs_script($scope, "#input/0"));
const $input$1 = /*@__PURE__*/ _const("input", ($scope) => {
	_attrs($scope, "#input/0", $scope.input, _controllable_input);
	$input__script($scope);
});
var text_field_default = /*@__PURE__*/ _template("__tests__/tags/text-field.marko", $template$1, " b", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4) => `<form>${_w0}${_w1}<!>${_w2}${_w3}${_w4}</form><p><!> <!> <!> <!></p>`)($template$4, $template$3, $template$1, $template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1, _w2, _w3, _w4) => `D/${_w0}&/${_w1}&%b/${_w2}&/${_w3}&/${_w4}&lD%c%c%c%l`)(" b", " b", " b", " b", " b");
const $picklist_content = /*@__PURE__*/ _content("__tests__/template.marko/content#4", "<option value=new>New</option><option value=old>Old</option><option value=top>Top</option>");
const $for_content__size__OR__value = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/size+value#9", 3, ($scope) => $input$2($scope["#childScope/0"], {
	name: "size",
	value: $scope.value,
	checkedValue: $scope._.size,
	checkedValueChange: $checkedValueChange($scope)
}));
const $for_content__size = /*@__PURE__*/ _for_closure("#text/2", $for_content__size__OR__value, 20);
const $for_content__setup = $for_content__size;
const $for_content__value = /*@__PURE__*/ _const("value", $for_content__size__OR__value);
const $for_content__$params = $for_content__value;
const $on = /*@__PURE__*/ _fill("__tests__/template.marko/fill/on#5", /*@__PURE__*/ _fill_let("on/16", ($scope) => {
	$input$4($scope["#childScope/0"], {
		name: "on",
		checked: $scope.on,
		checkedChange: $checkedChange($scope)
	});
	_text($scope["#text/6"], String($scope.on));
}));
const $input_on = $on;
const $sort = /*@__PURE__*/ _fill("__tests__/template.marko/fill/sort#6", /*@__PURE__*/ _fill_let("sort/17", ($scope) => {
	$input$3($scope["#childScope/1"], {
		name: "sort",
		value: $scope.sort,
		valueChange: $valueChange($scope),
		content: $picklist_content($scope)
	});
	$input$1($scope["#childScope/4"], {
		name: "shown",
		value: $scope.sort
	});
	_text($scope["#text/7"], $scope.sort);
}));
const $input_sort = $sort;
const $size = /*@__PURE__*/ _fill("__tests__/template.marko/fill/size#7", /*@__PURE__*/ _fill_let("size/18", ($scope) => {
	_text($scope["#text/8"], $scope.size);
	$for_content__size($scope);
}));
const $input_size = $size;
const $seen = _let("seen/19", ($scope) => _text($scope["#text/9"], $scope.seen));
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/2", $template$2, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b"), $for_content__setup, $for_content__$params);
function $setup($scope) {
	$seen($scope, "");
	$for($scope, [[
		"s",
		"m",
		"l"
	]]);
}
const $input_plain = ($scope, input_plain) => {
	$input$1($scope["#childScope/3"], {
		name: "plain",
		value: input_plain
	});
	$input$1($scope["#childScope/5"], {
		name: "heard",
		value: input_plain,
		valueChange: $valueChange2($scope)
	});
};
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_sort($scope, input.sort);
	$input_size($scope, input.size);
	$input_plain($scope, input.plain);
};
const $checkedValueChange = ($scope) => (_new_size) => $size($scope._, _new_size);
const $checkedChange = ($scope) => (_new_on) => $on($scope, _new_on);
const $valueChange = ($scope) => (_new_sort) => $sort($scope, _new_sort);
const $valueChange2 = ($scope) => (next) => {
	$seen($scope, next);
};
_resumed["__tests__/template.marko/fn/$checkedValueChange#2"] = $checkedValueChange;
_resumed["__tests__/template.marko/fn/$checkedChange#0"] = $checkedChange;
_resumed["__tests__/template.marko/fn/$valueChange#1"] = $valueChange;
_resumed["__tests__/template.marko/fn/$valueChange2#3"] = $valueChange2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
