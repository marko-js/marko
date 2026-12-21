// tags/session-value.marko
const $template$3 = "";
const $walks$3 = "";
const $value$1 = /*@__PURE__*/ _fill("__tests__/tags/session-value.marko/fill/value#1", /*@__PURE__*/ _fill_let("value/3", ($scope) => _return($scope, $scope.value)));
const $input_value$2 = $value$1;
function $setup$3($scope) {
	_return_change($scope, $valueChange$2($scope));
}
const $input$3 = ($scope, input) => $input_value$2($scope, input.value);
const $valueChange$2 = ($scope) => function(next) {
	$value$1($scope, next);
};
_resumed["__tests__/tags/session-value.marko/fn/$valueChange#0"] = $valueChange$2;
var session_value_default = /*@__PURE__*/ _template("__tests__/tags/session-value.marko", "", "", /*@__PURE__*/ _debug_return_setup($setup$3), $input$3);

// tags/draft-value.marko
const $template$2 = "";
const $walks$2 = "";
const $value = /*@__PURE__*/ _fill("__tests__/tags/draft-value.marko/fill/value#1", /*@__PURE__*/ _fill_let("value/3", ($scope) => _return($scope, $scope.value)));
const $input_value$1 = $value;
function $setup$2($scope) {
	_return_change($scope, $valueChange$1($scope));
}
const $input$2 = ($scope, input) => $input_value$1($scope, input.value);
const $valueChange$1 = ($scope) => function(next) {
	if (next !== undefined) $value($scope, next);
};
_resumed["__tests__/tags/draft-value.marko/fn/$valueChange#0"] = $valueChange$1;
var draft_value_default = /*@__PURE__*/ _template("__tests__/tags/draft-value.marko", "", "", /*@__PURE__*/ _debug_return_setup($setup$2), $input$2);

// tags/text-area.marko
const $template$1 = "<textarea></textarea>";
const $walks$1 = " b";
const $input_value__OR__input_valueChange = /*@__PURE__*/ _or_setup("__tests__/tags/text-area.marko/setup/input_value+input_valueChange#1", 6, ($scope) => _attr_textarea_value($scope, "#textarea/0", $scope.input_value, $scope.input_valueChange));
const $input_value = /*@__PURE__*/ _const("input_value", $input_value__OR__input_valueChange);
const $input_valueChange = /*@__PURE__*/ _const("input_valueChange", $input_value__OR__input_valueChange);
const $setup__script = _script("__tests__/tags/text-area.marko/effect#0", ($scope) => _attr_textarea_value_script($scope, "#textarea/0"));
const $setup$1 = $setup__script;
const $input_name = ($scope, input_name) => _attr($scope["#textarea/0"], "name", input_name);
const $input$1 = ($scope, input) => {
	$input_name($scope, input.name);
	$input_value($scope, input.value);
	$input_valueChange($scope, input.valueChange);
};
var text_area_default = /*@__PURE__*/ _template("__tests__/tags/text-area.marko", $template$1, " b", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1, _w2) => `${_w0}${_w1}<form>${_w2}<button>Send</button></form><p> </p>`)("", "", $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1, _w2) => `0${_w0}&0${_w1}&D/${_w2}& lD l`)("", "", " b");
const $error = _var_resume("__tests__/template.marko/var/error#1", ($scope, error) => $input_value$1($scope["#childScope/2"], error && error.text || ""));
function $setup($scope) {
	$setup$3($scope["#childScope/0"]);
	$setup$2($scope["#childScope/2"]);
	$setup$1($scope["#childScope/4"]);
	$input_name($scope["#childScope/4"], "text");
	$input_valueChange($scope["#childScope/4"], $valueChange($scope));
	_var($scope, "#childScope/0", $error);
	_var($scope, "#childScope/2", $text);
}
const $input_error = ($scope, input_error) => $input_value$2($scope["#childScope/0"], input_error);
const $text = _var_resume("__tests__/template.marko/var/text#2", ($scope, text) => {
	$input_value($scope["#childScope/4"], text);
	_text($scope["#text/6"], text);
	_attr($scope["#button/5"], "disabled", !text?.length);
});
const $input = ($scope, input) => $input_error($scope, input.error);
const $valueChange = ($scope) => (_new_text) => _var_change($scope["#childScope/2"], _new_text, "text");
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
