// template.marko
const $Row_content__a__OR__b__OR__c = /*@__PURE__*/ _or_setup("a5", 8, ($scope) => _text($scope.a, $scope.e + $scope.f + $scope.h), 2);
const $Row_content__a = /*@__PURE__*/ _const(4, $Row_content__a__OR__b__OR__c);
const $n = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(7, ($scope) => $Row_content__a($scope.a, $scope.h)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.h + 1);
}));
