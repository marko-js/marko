// template.marko
const $Inner_content__c__OR__k = /*@__PURE__*/ _or_setup("a7", 4, ($scope) => _text($scope.a, $scope._.d + $scope.d));
const $Inner_content__k = /*@__PURE__*/ _const(3, $Inner_content__c__OR__k);
const $for_content__n = /*@__PURE__*/ _register("a6", /*@__PURE__*/ _for_closure(1, ($scope) => $Inner_content__k($scope.a, $scope._.g), 8));
const $n = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(6, $for_content__n));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.g + 1);
}));
