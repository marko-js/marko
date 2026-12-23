// template.marko
const $name = /*@__PURE__*/ _let(3, ($scope) => _text($scope.b, $scope.d));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$name($scope, $scope.d + "!");
}));
