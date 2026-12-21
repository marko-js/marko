// tags/counter.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input_value = /*@__PURE__*/ _const("input_value", ($scope) => _return($scope, $scope.input_value));
const $input = ($scope, input) => $input_value($scope, input.value);
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input));

// template.marko
const $template = "";
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&`)("");
const $x = ($scope, x) => {};
function $setup($scope) {
	$input_value($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $x);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
