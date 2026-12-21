// tags/panel.marko
const $Inner_content__c__OR__k = /*@__PURE__*/ _or_setup("b7", 4, ($scope) => _text($scope.a, $scope._.b + $scope.d));
const $Inner_content__k = /*@__PURE__*/ _const(3, $Inner_content__c__OR__k);
const $if_content__n = /*@__PURE__*/ _register("b6", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $Inner_content__k($scope.a, $scope._.g)));
const $n = /*@__PURE__*/ _fill("b3", /*@__PURE__*/ _let(6, $if_content__n));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.g + 1);
}));
