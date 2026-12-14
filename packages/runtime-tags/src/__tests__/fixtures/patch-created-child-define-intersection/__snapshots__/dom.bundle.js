// tags/panel.marko
const $Inner_content__c__OR__k = /*@__PURE__*/ _or(4, ($scope) => _text($scope.a, $scope._.b + $scope.d), "b2");
const $Inner_content__k = /*@__PURE__*/ _const(3, $Inner_content__c__OR__k);
const $if_content__n = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $Inner_content__k($scope.a, $scope._.g), "b7");
const $n = /*@__PURE__*/ _fill_let("b6", 6, $if_content__n);
const $setup__script = _script("b5", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.g + 1);
}));
