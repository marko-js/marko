// template.marko
const $if_content__n__OR__m = /*@__PURE__*/ _or(2, ($scope) => _text($scope.b, $scope._.M + $scope._.c + $scope._.d));
const $if_content__n = /*@__PURE__*/ _register("a6", /*@__PURE__*/ _if_closure(0, 0, $if_content__n__OR__m));
const $if_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$for_content__n($scope._, +$scope._.c + 1);
}));
const $if_content__m = /*@__PURE__*/ _register("a7", /*@__PURE__*/ _if_closure(0, 0, $if_content__n__OR__m));
const $for_content__n = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, $if_content__n));
const $for_content__m = _fill("a3", /*@__PURE__*/ _let(3, $if_content__m));
