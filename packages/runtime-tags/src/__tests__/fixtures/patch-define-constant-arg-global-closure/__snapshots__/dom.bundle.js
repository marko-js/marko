// template.marko
const $n = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(3, ($scope) => _text($scope.c, $scope.d)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.d + 1);
}));
