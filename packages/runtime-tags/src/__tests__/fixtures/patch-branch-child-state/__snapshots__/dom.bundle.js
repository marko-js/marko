// tags/counter.marko
const $n = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(7, ($scope) => _text($scope.b, $scope.h)));
const $setup__script = _script("b0", ($scope) => _on($scope.c, "click", function() {
	$n($scope, +$scope.h + 1);
}));
