// template.marko
const $first = /*@__PURE__*/ _let(7, ($scope) => _text($scope.b, $scope.h));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$first($scope, $scope.h + "?");
}));

// child.marko
const $second = /*@__PURE__*/ _let(5, ($scope) => _text($scope.b, $scope.f));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$second($scope, $scope.f + "!");
}));
