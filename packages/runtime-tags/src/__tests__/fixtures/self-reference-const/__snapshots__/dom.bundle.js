// template.marko
const $setup__script = _script("a3", ($scope) => _on($scope.b, "click", function() {
	console.log($scope.g.v, $scope.g.self() === $scope.g, $scope.h.self() === $scope.h, $scope.j, $scope.k() === $scope.k);
}));
const $a = ($scope) => () => $scope.g;
const $vSelf = ($scope) => () => $scope.k;
const $c = ($scope) => () => $scope.h;
_resumed.a0 = $a;
_resumed.a2 = $vSelf;
_resumed.a1 = $c;
