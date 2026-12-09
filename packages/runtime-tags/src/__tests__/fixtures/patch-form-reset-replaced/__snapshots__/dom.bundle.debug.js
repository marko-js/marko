// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $else_content__input_plain = /*@__PURE__*/ _if_closure("#text/0", 1, ($scope) => _attr_input_value_default($scope, "#input/0", $scope._.input_plain), "__tests__/template.marko_2_input_plain#0:5/setup");
const $else_content__setup__script = _script("__tests__/template.marko_2", ($scope) => _attr_input_value_script($scope, "#input/1"));
const $else_content__setup = ($scope) => {
	$else_content__input_plain._($scope);
	$else_content__text._($scope);
	$else_content__$valueChange._($scope);
	$else_content__setup__script($scope);
};
const $else_content__text__OR__$valueChange = /*@__PURE__*/ _or(2, ($scope) => _attr_input_value($scope, "#input/1", $scope._.text, $scope._.$valueChange), "__tests__/template.marko_2_text#0:6_$valueChange#0:7/setup");
const $else_content__text = /*@__PURE__*/ _if_closure("#text/0", 1, $else_content__text__OR__$valueChange);
const $else_content__$valueChange = /*@__PURE__*/ _if_closure("#text/0", 1, $else_content__text__OR__$valueChange);
const $if_content__input_plain = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _attr_input_value_default($scope, "#input/0", $scope._.input_plain), "__tests__/template.marko_1_input_plain#0:5/setup");
const $if_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _attr_input_value_script($scope, "#input/1"));
const $if_content__setup = ($scope) => {
	$if_content__input_plain._($scope);
	$if_content__text._($scope);
	$if_content__$valueChange._($scope);
	$if_content__setup__script($scope);
};
const $if_content__text__OR__$valueChange = /*@__PURE__*/ _or(2, ($scope) => _attr_input_value($scope, "#input/1", $scope._.text, $scope._.$valueChange), "__tests__/template.marko_1_text#0:6_$valueChange#0:7/setup");
const $if_content__text = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__text__OR__$valueChange);
const $if_content__$valueChange = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__text__OR__$valueChange);
const $text = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_text#6/fill", "text/6", ($scope) => {
	$if_content__text($scope);
	$else_content__text($scope);
});
const $input_text = $text;
const $valueChange3 = /*@__PURE__*/ _const("$valueChange");
function $setup($scope) {
	$valueChange3($scope, $valueChange2($scope));
}
const $if = /*@__PURE__*/ _if("#text/0", "<form method=POST action=/one><input name=plain><input name=text></form>", "D b ", $if_content__setup, "<form method=POST action=/two><input name=plain><input name=text></form>", "D b ", $else_content__setup);
const $input_step = ($scope, input_step) => $if($scope, input_step === 1 ? 0 : 1);
const $input = ($scope, input) => {
	$input_text($scope, input.text);
	$input_step($scope, input.step);
	$input_plain($scope, input.plain);
};
const $input_plain = /*@__PURE__*/ _const("input_plain", ($scope) => {
	$if_content__input_plain($scope);
	$else_content__input_plain($scope);
});
const $valueChange2 = ($scope) => (_new_text) => $text($scope, _new_text);
_resumed["__tests__/template.marko_0/valueChange2"] = $valueChange2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
