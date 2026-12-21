// template.marko
const $if_content__x = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.b, $scope._.h)));
const $if_content__Y = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.c, $scope._.i)));
const $for_content__setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$for_content__flip($scope, false);
}));
const $for_content__Y = /*@__PURE__*/ _const(8, $if_content__Y);
const $for_content__x__OR__n = /*@__PURE__*/ _or(9, ($scope) => $for_content__Y($scope, $scope.h + $scope.g));
const $for_content__x = /*@__PURE__*/ _const(7, ($scope) => {
	$for_content__x__OR__n($scope);
	$if_content__x($scope);
});
const $for_content__flip = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(6, ($scope) => {
	$for_content__x($scope, $scope.g ? "X" : "x");
	$for_content__x__OR__n($scope);
}));
