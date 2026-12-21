// template.marko
const $wrapper_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$shown($scope._._, $scope.b);
}));
const $shown = _let(6, ($scope) => _text($scope.b, $scope.g));
