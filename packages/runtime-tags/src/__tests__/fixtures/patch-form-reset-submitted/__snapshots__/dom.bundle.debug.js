// tags/text-field.marko
const $template$2 = "<input>";
const $walks$2 = " b";
const $input_value__OR__input_valueChange = /*@__PURE__*/ _or(6, ($scope) => _attr_input_value($scope, "#input/0", $scope.input_value, $scope.input_valueChange), "__tests__/tags/text-field.marko_0_input_value#4_input_valueChange#5/setup");
const $input_value = /*@__PURE__*/ _const("input_value", $input_value__OR__input_valueChange);
const $input_valueChange = /*@__PURE__*/ _const("input_valueChange", $input_value__OR__input_valueChange);
const $setup__script$2 = _script("__tests__/tags/text-field.marko_0", ($scope) => _attr_input_value_script($scope, "#input/0"));
const $setup$2 = $setup__script$2;
const $input_name = ($scope, input_name) => _attr($scope["#input/0"], "name", input_name);
const $input$2 = ($scope, input) => {
	$input_name($scope, input.name);
	$input_value($scope, input.value);
	$input_valueChange($scope, input.valueChange);
};
var text_field_default = /*@__PURE__*/ _template("__tests__/tags/text-field.marko", $template$2, " b", $setup$2, $input$2);

// tags/choice-fields.marko
const $template$1 = "<input type=checkbox name=wagree><input type=radio name=wsize><input type=radio name=wsize><select name=wcolor><option value=red>red</option><option value=blue>blue</option></select>";
const $walks$1 = " b b b b";
const $input_agree__OR__input_agreeChange = /*@__PURE__*/ _or(8, ($scope) => _attr_input_checked($scope, "#input/0", $scope.input_agree, $scope.input_agreeChange), "__tests__/tags/choice-fields.marko_0_input_agree#6_input_agreeChange#7/setup");
const $input_agree$1 = /*@__PURE__*/ _const("input_agree", $input_agree__OR__input_agreeChange);
const $input_agreeChange = /*@__PURE__*/ _const("input_agreeChange", $input_agree__OR__input_agreeChange);
const $setup__script$1 = _script("__tests__/tags/choice-fields.marko_0", ($scope) => {
	_attr_input_checked_script($scope, "#input/0");
	_attr_input_checkedValue_script($scope, "#input/1");
	_attr_input_checkedValue_script($scope, "#input/2");
	_attr_select_value_script($scope, "#select/3");
});
const $setup$1 = $setup__script$1;
const $input_size__OR__input_sizeChange = /*@__PURE__*/ _or(11, ($scope) => {
	_attr_input_checkedValue($scope, "#input/1", $scope.input_size, $scope.input_sizeChange, "s");
	_attr_input_checkedValue($scope, "#input/2", $scope.input_size, $scope.input_sizeChange, "m");
}, "__tests__/tags/choice-fields.marko_0_input_size#9_input_sizeChange#10/setup");
const $input_size$1 = /*@__PURE__*/ _const("input_size", $input_size__OR__input_sizeChange);
const $input_sizeChange = /*@__PURE__*/ _const("input_sizeChange", $input_size__OR__input_sizeChange);
const $input_color__OR__input_colorChange = /*@__PURE__*/ _or(14, ($scope) => _attr_select_value($scope, "#select/3", $scope.input_color, $scope.input_colorChange), "__tests__/tags/choice-fields.marko_0_input_color#12_input_colorChange#13/setup");
const $input_color$1 = /*@__PURE__*/ _const("input_color", $input_color__OR__input_colorChange);
const $input_colorChange = /*@__PURE__*/ _const("input_colorChange", $input_color__OR__input_colorChange);
const $input$1 = ($scope, input) => {
	$input_agree$1($scope, input.agree);
	$input_agreeChange($scope, input.agreeChange);
	$input_size$1($scope, input.size);
	$input_sizeChange($scope, input.sizeChange);
	$input_color$1($scope, input.color);
	$input_colorChange($scope, input.colorChange);
};
var choice_fields_default = /*@__PURE__*/ _template("__tests__/tags/choice-fields.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<form method=POST action=/save><input name=plain>${_w0}${_w1}<input name=text><input type=checkbox name=agree><input type=radio name=size><input type=radio name=size><select name=color><option value=red>red</option><option value=blue>blue</option></select><input name=note><button>save</button><button type=reset>reset</button></form><a href=/other>other</a><p><!> <!> <!> <!> <!></p>`)($template$2, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `D b/${_w0}&/${_w1}& b b b b b lbD%c%c%c%c%l`)(" b", $walks$1);
const $text = _let("text/23", ($scope) => {
	_attr_input_value($scope, "#input/3", $scope.text, $valueChange($scope));
	_text($scope["#text/9"], $scope.text);
});
const $input_text = $text;
const $agree = _let("agree/24", ($scope) => {
	_attr_input_checked($scope, "#input/4", $scope.agree, $checkedChange($scope));
	_text($scope["#text/10"], $scope.agree);
});
const $input_agree = ($scope, input_agree) => {
	$input_agree$1($scope["#childScope/2"], input_agree);
	$agree($scope, input_agree);
};
const $size__OR__$checkedValueChange = /*@__PURE__*/ _or(27, ($scope) => {
	_attr_input_checkedValue($scope, "#input/5", $scope.size, $scope.$checkedValueChange, "s");
	_attr_input_checkedValue($scope, "#input/6", $scope.size, $scope.$checkedValueChange, "m");
}, "__tests__/template.marko_0_size#25_$checkedValueChange#26/setup");
const $size = _let("size/25", ($scope) => {
	_text($scope["#text/11"], $scope.size);
	$size__OR__$checkedValueChange($scope);
});
const $input_size = ($scope, input_size) => {
	$input_size$1($scope["#childScope/2"], input_size);
	$size($scope, input_size);
};
const $checkedValueChange3 = /*@__PURE__*/ _const("$checkedValueChange", $size__OR__$checkedValueChange);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_attr_input_value_script($scope, "#input/3");
	_attr_input_checked_script($scope, "#input/4");
	_attr_input_checkedValue_script($scope, "#input/5");
	_attr_input_checkedValue_script($scope, "#input/6");
	_attr_select_value_script($scope, "#select/7");
	_attr_input_value_script($scope, "#input/8");
});
function $setup($scope) {
	$setup$2($scope["#childScope/1"]);
	$input_name($scope["#childScope/1"], "wrapped");
	$input_valueChange($scope["#childScope/1"]);
	$setup$1($scope["#childScope/2"]);
	$input_agreeChange($scope["#childScope/2"]);
	$input_sizeChange($scope["#childScope/2"]);
	$input_colorChange($scope["#childScope/2"]);
	$checkedValueChange3($scope, $checkedValueChange2($scope));
	$setup__script($scope);
}
const $color = _let("color/28", ($scope) => {
	_attr_select_value($scope, "#select/7", $scope.color, $valueChange2($scope));
	_text($scope["#text/12"], $scope.color);
});
const $input_color = ($scope, input_color) => {
	$input_color$1($scope["#childScope/2"], input_color);
	$color($scope, input_color);
};
const $note = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_note#29/fill", "note/29", ($scope) => {
	_attr_input_value($scope, "#input/8", $scope.note, $valueChange3($scope));
	_text($scope["#text/13"], $scope.note);
});
const $input_note = $note;
const $input_plain = /*@__PURE__*/ _const("input_plain", ($scope) => _attr_input_value_default($scope, "#input/0", $scope.input_plain));
const $input_wrapped = ($scope, input_wrapped) => $input_value($scope["#childScope/1"], input_wrapped);
const $input = ($scope, input) => {
	$input_text($scope, input.text);
	$input_agree($scope, input.agree);
	$input_size($scope, input.size);
	$input_color($scope, input.color);
	$input_note($scope, input.note);
	$input_plain($scope, input.plain);
	$input_wrapped($scope, input.wrapped);
};
const $valueChange = ($scope) => (_new_text) => $text($scope, _new_text);
const $checkedChange = ($scope) => (_new_agree) => $agree($scope, _new_agree);
const $checkedValueChange2 = ($scope) => (_new_size) => $size($scope, _new_size);
const $valueChange2 = ($scope) => (_new_color) => $color($scope, _new_color);
const $valueChange3 = ($scope) => (_new_note) => $note($scope, _new_note);
_resumed["__tests__/template.marko_0/valueChange"] = $valueChange;
_resumed["__tests__/template.marko_0/checkedChange"] = $checkedChange;
_resumed["__tests__/template.marko_0/checkedValueChange2"] = $checkedValueChange2;
_resumed["__tests__/template.marko_0/valueChange2"] = $valueChange2;
_resumed["__tests__/template.marko_0/valueChange3"] = $valueChange3;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
