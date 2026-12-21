// template.marko
const $if_content2__Y = /*@__PURE__*/ _register("a7", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.g)));
const $if_content2__Z = /*@__PURE__*/ _register("a8", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.b, $scope._.h)));
const $if_content__Y = /*@__PURE__*/ _const(6, $if_content2__Y);
const $if_content__other__OR__x = /*@__PURE__*/ _or(5, ($scope) => $if_content__Y($scope, $scope.e + $scope.d));
const $if_content__Z = /*@__PURE__*/ _const(7, $if_content2__Z);
const $if_content__x__OR__n = /*@__PURE__*/ _or(8, ($scope) => $if_content__Z($scope, $scope.e + $scope.c));
const $if_content__x = /*@__PURE__*/ _const(4, ($scope) => {
	$if_content__other__OR__x($scope);
	$if_content__x__OR__n($scope);
});
const $if_content__flip = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, ($scope) => {
	$if_content__x($scope, $scope.c ? "X" : "x");
	$if_content__x__OR__n($scope);
}));
const $if_content__setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$if_content__flip($scope, false);
	$if_content__other($scope, "P");
}));
const $if_content__other = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(3, $if_content__other__OR__x));
