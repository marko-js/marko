// template.marko
const $if_content2__r = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.d)));
const $if_content2__Y = /*@__PURE__*/ _register("a6", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.b, $scope._.e)));
const $if_content__Y = /*@__PURE__*/ _const(4, $if_content2__Y);
const $if_content__a2__OR__n = /*@__PURE__*/ _or(5, ($scope) => $if_content__Y($scope, $scope.d + $scope.c));
const $if_content__r = /*@__PURE__*/ _const(3, ($scope) => {
	$if_content__a2__OR__n($scope);
	$if_content2__r($scope);
});
const $if_content__flip = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, ($scope) => {
	$if_content__r($scope, $scope.c ? "X" : "x");
	$if_content__a2__OR__n($scope);
}));
const $if_content__setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$if_content__flip($scope, false);
}));
