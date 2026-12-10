// template.marko
const $if_content2__shown = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.g), "a6");
const $if_content2__Y = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.b, $scope._.h), "a7");
const $if_content__shown = /*@__PURE__*/ _const(6, $if_content2__shown);
const $if_content__label__OR__mark = /*@__PURE__*/ _or(5, ($scope) => $if_content__shown($scope, $scope.d + $scope.e), "a5");
const $if_content__Y = /*@__PURE__*/ _const(7, $if_content2__Y);
const $if_content__label__OR__n = /*@__PURE__*/ _or(8, ($scope) => $if_content__Y($scope, $scope.d + $scope.c));
const $if_content__label = /*@__PURE__*/ _const(3, ($scope) => {
	$if_content__label__OR__mark($scope);
	$if_content__label__OR__n($scope);
});
const $if_content__flip = /*@__PURE__*/ _fill_let("a4", 2, ($scope) => {
	$if_content__label($scope, $scope.c ? "two" : "one");
	$if_content__label__OR__n($scope);
});
const $if_content__setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$if_content__flip($scope, false);
}));
