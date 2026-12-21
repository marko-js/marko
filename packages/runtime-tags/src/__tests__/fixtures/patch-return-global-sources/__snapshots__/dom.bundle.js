// value.marko
const $template = "";
const $walks = "";
const $input_p = /*@__PURE__*/ _const(2, ($scope) => _return($scope, $scope.c));
const $input = ($scope, input) => $input_p($scope, input.p);
var value_default = /*@__PURE__*/ _template("c", "", "", 0, $input);

// template.marko
const $name = _var_resume("b0", ($scope, name) => _text($scope.h, name));
const $dynamicTag3 = /*@__PURE__*/ _dynamic_tag(4, 0, ($_) => $count);
const $input_on__OR__n = /*@__PURE__*/ _or_setup("b6", 16, ($scope) => $dynamicTag3($scope, $scope.m && value_default, ($_) => ({ p: $scope.p })));
const $value = _var_resume("b1", ($scope, value) => _text($scope.i, value));
const $n = /*@__PURE__*/ _fill("b5", /*@__PURE__*/ _let(15, $input_on__OR__n));
const $setup__script = _script("b3", ($scope) => _on($scope.g, "click", function() {
	$n($scope, +$scope.p + 1);
}));
const $count = _var_resume("b2", ($scope, count) => _text($scope.j, count));
