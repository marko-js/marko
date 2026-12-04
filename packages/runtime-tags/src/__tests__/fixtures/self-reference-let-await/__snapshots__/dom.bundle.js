// template.marko
const $await_content__setup = _script("a1", ($scope) => _on($scope.b, "click", function() {
	console.log($scope.f.v, $scope.f.self() === $scope.f);
}));
const $a = ($scope) => () => $scope.f;
_resumed.a0 = $a;
