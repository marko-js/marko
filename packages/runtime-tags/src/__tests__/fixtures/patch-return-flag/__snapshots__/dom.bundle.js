// tags/x.marko
const $template$1 = "";
const $walks$1 = "";
const $input_p__OR__input_q = /*@__PURE__*/ _or_setup("c0", 4, ($scope) => _return($scope, $scope.c + $scope.d));
const $input_p$1 = /*@__PURE__*/ _const(2, $input_p__OR__input_q);
const $input_q = /*@__PURE__*/ _const(3, $input_p__OR__input_q);
const $input$1 = ($scope, input) => {
	$input_p$1($scope, input.p);
	$input_q($scope, input.q);
};
var x_default = /*@__PURE__*/ _template("c", "", "", 0, $input$1);

// tags/y.marko
const $template = "";
const $walks = "";
const $input_p = /*@__PURE__*/ _const(2, ($scope) => _return($scope, $scope.c + "?"));
const $input = ($scope, input) => $input_p($scope, input.p);
var y_default = /*@__PURE__*/ _template("d", "", "", 0, $input);

// tags/gate.marko
const $flag__OR__v = /*@__PURE__*/ _or_setup("b2", 8, ($scope) => _text($scope.c, $scope.h + $scope.g), 1, 1);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0, 0, ($_) => $v);
const $v = _var_resume("b0", /*@__PURE__*/ _const(7, $flag__OR__v));
const $input_on = ($scope, input_on) => $dynamicTag($scope, input_on ? x_default : y_default, ($_) => ({
	p: "k",
	q: "!"
}));

// template.marko
const $on = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $input_on($scope.b, $scope.c)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$on($scope, !$scope.c);
}));
