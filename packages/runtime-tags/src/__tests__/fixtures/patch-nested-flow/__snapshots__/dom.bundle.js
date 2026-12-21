// tags/badge.marko
const $seen = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(6, ($scope) => _text($scope.b, $scope.g)));
const $setup__script = _script("b0", ($scope) => _on($scope.c, "click", function() {
	$seen($scope, +$scope.g + 1);
}));
