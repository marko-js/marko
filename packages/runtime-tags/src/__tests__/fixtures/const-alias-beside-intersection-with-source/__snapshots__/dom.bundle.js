// template.marko
const $total = /*@__PURE__*/ _const(4, ($scope) => $shown($scope, $scope.e));
const $count__OR__total = ($scope) => _text($scope.c, $scope.e + " for " + $scope.d);
const $count = /*@__PURE__*/ _let(3, ($scope) => {
	$total($scope, $scope.d * 2);
	$count__OR__total($scope);
});
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.d + 1);
}));
const $shown = ($scope, total) => _text($scope.b, total);
