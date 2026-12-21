// template.marko
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(8, ($scope) => _text($scope.c, $scope.i)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.i + 1);
}));
