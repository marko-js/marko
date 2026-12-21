// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<form>${_w0}</form>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)(" b");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_valueChange($scope["#childScope/0"]);
}
const $input_q = ($scope, input_q) => $input_value($scope["#childScope/0"], input_q);
const $input = ($scope, input) => $input_q($scope, input.q);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/text-field.marko
const $template = "<input>";
const $walks = " b";
const $input_value__OR__input_valueChange = /*@__PURE__*/ _or_setup("__tests__/tags/text-field.marko/setup/input_value+input_valueChange#1", 5, ($scope) => _attr_input_value($scope, "#input/0", $scope.input_value, $scope.input_valueChange));
const $input_value = /*@__PURE__*/ _const("input_value", $input_value__OR__input_valueChange);
const $input_valueChange = /*@__PURE__*/ _const("input_valueChange", $input_value__OR__input_valueChange);
const $setup__script = _script("__tests__/tags/text-field.marko/effect#0", ($scope) => _attr_input_value_script($scope, "#input/0"));
const $setup = $setup__script;
const $input = ($scope, input) => {
	$input_value($scope, input.value);
	$input_valueChange($scope, input.valueChange);
};
var text_field_default = /*@__PURE__*/ _template("__tests__/tags/text-field.marko", $template, " b", $setup, $input);
