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
const $template = "<div></div><!><!>";
const $walks = " b%c";
const $setup = ($_) => {};
const $if_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	$input$1($scope["#childScope/0"], {
		foo: "bar",
		output: $output_getter($scope._)
	});
};
const $output_getter = _el_resume("__tests__/template.marko/getter/output#0", "#div/0");
const $if = /*@__PURE__*/ _if("#text/1", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
