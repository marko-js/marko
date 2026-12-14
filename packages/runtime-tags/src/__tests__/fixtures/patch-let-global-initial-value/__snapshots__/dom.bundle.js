// tags/counter.marko
const $count = /*@__PURE__*/ _fill_let("b2", 6, ($scope) => _text($scope.b, $scope.g));
const $setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.g + 1);
}));
