// template.marko
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	console.log($scope.g.v, $scope.g.self() === $scope.g, $scope.g.me === $scope.g);
}));
const $a = ($scope) => () => $scope.g;
_resumed.a0 = $a;
