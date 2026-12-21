// lazy.marko
const $count = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(2, ($scope) => _text($scope.b, $scope.c)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.c + 1);
}));

// other.marko
const $n = /*@__PURE__*/ _fill("d1", /*@__PURE__*/ _let(6, ($scope) => _text($scope.c, $scope.g)));
const $setup__script = _script("d0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.g + 1);
}));
