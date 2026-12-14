// template.marko
const $n = /*@__PURE__*/ _fill_let("a4", 3, ($scope) => _text($scope.b, $scope.d));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.d + 1);
}));
