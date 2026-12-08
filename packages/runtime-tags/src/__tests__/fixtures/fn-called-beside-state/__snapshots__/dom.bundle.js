// template.marko
const $n__OR__get = /*@__PURE__*/ _or(7, ($scope) => _text($scope.a, $scope.g() + $scope.f));
const $n = /*@__PURE__*/ _let(5, $n__OR__get);
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.f + 1);
}));
const $get = ($scope) => () => "v:" + $scope.e;
_resumed.a0 = $get;
