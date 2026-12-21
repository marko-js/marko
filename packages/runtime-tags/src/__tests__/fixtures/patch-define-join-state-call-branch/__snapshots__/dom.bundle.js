// tags/panel.marko
const $if_content__input_a__OR__input_b = /*@__PURE__*/ _or_setup("b8", 1, ($scope) => _text($scope.a, $scope._._.f + $scope._._.g));
const $if_content__input_a = /*@__PURE__*/ _closure_get_setup("b2", 9, $if_content__input_a__OR__input_b, ($scope) => $scope._._, "b6", 0);
const $if_content__setup = ($scope) => {
	$if_content__input_a($scope);
	$if_content__input_b($scope);
};
const $if_content__input_b = /*@__PURE__*/ _closure_get_setup("b3", 10, $if_content__input_a__OR__input_b, ($scope) => $scope._._, "b7", 0);
const $Row_content__if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content__setup);
const $Row_content__show = ($scope, show) => $Row_content__if($scope, show ? 0 : 1);
const $t = /*@__PURE__*/ _fill("b4", /*@__PURE__*/ _let(8, ($scope) => $Row_content__show($scope.a, $scope.i)));
const $setup__script$1 = _script("b0", ($scope) => _on($scope.c, "click", function() {
	$t($scope, !$scope.i);
}));
const $input_b__closure = /*@__PURE__*/ _closure($if_content__input_b);
const $input_b = /*@__PURE__*/ _const(6, $input_b__closure);

// template.marko
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(8, ($scope) => $input_b($scope.a, $scope.i)));
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$n($scope, $scope.i + "k");
}));
