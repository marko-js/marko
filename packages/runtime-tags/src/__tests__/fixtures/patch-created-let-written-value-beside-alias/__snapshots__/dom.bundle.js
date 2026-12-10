// template.marko
const $if_content2__Y = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.g), "a7");
const $if_content2__Z = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.b, $scope._.h), "a8");
const $if_content__Y = /*@__PURE__*/ _const(6, $if_content2__Y);
const $if_content__other__OR__x = /*@__PURE__*/ _or(5, ($scope) => $if_content__Y($scope, $scope.e + $scope.d));
const $if_content__Z = /*@__PURE__*/ _const(7, $if_content2__Z);
const $if_content__x__OR__n = /*@__PURE__*/ _or(8, ($scope) => $if_content__Z($scope, $scope.e + $scope.c));
const $if_content__x = /*@__PURE__*/ _const(4, ($scope) => {
	$if_content__other__OR__x($scope);
	$if_content__x__OR__n($scope);
});
const $if_content__flip = /*@__PURE__*/ _fill_let("a5", 2, ($scope) => {
	$if_content__x($scope, $scope.c ? "X" : "x");
	$if_content__x__OR__n($scope);
});
const $if_content__setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$if_content__flip($scope, false);
	$if_content__other($scope, "P");
}));
const $if_content__other = /*@__PURE__*/ _fill_let("a6", 3, $if_content__other__OR__x);
