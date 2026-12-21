// template.marko
const $n = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(10, ($scope) => _text($scope.b, $scope.k)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.k + 1);
}));

// card.marko
const $c = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(7, ($scope) => _text($scope.c, $scope.h)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$c($scope, +$scope.h + 1);
}));
