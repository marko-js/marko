// tags/x.marko
const $template$1 = "";
const $walks$1 = "";
const $input_p__OR__input_q$1 = /*@__PURE__*/ _or_setup("c0", 4, ($scope) => _return($scope, $scope.c + $scope.d));
const $input_p$2 = /*@__PURE__*/ _const(2, $input_p__OR__input_q$1);
const $input_q$1 = /*@__PURE__*/ _const(3, $input_p__OR__input_q$1);
const $input$1 = ($scope, input) => {
	$input_p$2($scope, input.p);
	$input_q$1($scope, input.q);
};
var x_default = /*@__PURE__*/ _template("c", "", "", 0, $input$1);

// tags/y.marko
const $template = "";
const $walks = "";
const $input_p__OR__input_q = /*@__PURE__*/ _or_setup("d0", 4, ($scope) => _return($scope, $scope.c + $scope.d));
const $input_p$1 = /*@__PURE__*/ _const(2, $input_p__OR__input_q);
const $input_q = /*@__PURE__*/ _const(3, $input_p__OR__input_q);
const $input = ($scope, input) => {
	$input_p$1($scope, input.p);
	$input_q($scope, input.q);
};
var y_default = /*@__PURE__*/ _template("d", "", "", 0, $input);

// tags/gate.marko
const $flag__OR__v = /*@__PURE__*/ _or_setup("b3", 11, ($scope) => _text($scope.c, $scope.k + $scope.j), 1, 1);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0, 0, ($_) => $v);
const $input_on__OR__input_p = /*@__PURE__*/ _or_setup("b2", 8, ($scope) => $dynamicTag($scope, $scope.f ? x_default : y_default, ($_) => ({
	p: $scope.h,
	q: "!"
})));
const $v = _var_resume("b0", /*@__PURE__*/ _const(10, $flag__OR__v));
const $input_p = /*@__PURE__*/ _const(7, $input_on__OR__input_p);

// template.marko
const $p = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $input_p($scope.b, $scope.c)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$p($scope, $scope.c + "k");
}));
