// tags/my-const.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = ($_) => {};
const $input_value = /*@__PURE__*/ _const("input_value", ($scope) => _return($scope, $scope.input_value));
const $input$2 = ($scope, input) => $input_value($scope, input.value);
var my_const_default = /*@__PURE__*/ _template("__tests__/tags/my-const.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/child.marko
const $template$1 = "";
const $walks$1 = /*@__PURE__*/ ((_w0) => `0${_w0}&`)("");
const $x = _var_resume("__tests__/tags/child.marko/var/x#0", /*@__PURE__*/ _const("x"));
const $input__OR__x__script = _script("__tests__/tags/child.marko/effect/input+x#1", ($scope) => $scope.input.output().innerHTML = $scope.x);
const $input__OR__x = $input__OR__x__script;
const $input$1 = /*@__PURE__*/ _const("input", ($scope) => {
	$input_value($scope["#childScope/0"], $scope.input.foo);
	$input__OR__x($scope);
});
function $setup$1($scope) {
	_var($scope, "#childScope/0", $x);
}
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<div></div>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` /${_w0}&b`)($walks$1);
const $output_getter = _el_resume("__tests__/template.marko/getter/output#0", "#div/0");
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
}
const $input_foo = ($scope, input_foo) => $input$1($scope["#childScope/1"], {
	foo: input_foo,
	output: $output_getter($scope)
});
const $input = ($scope, input) => $input_foo($scope, input.foo);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
