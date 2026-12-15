// template.marko
const $pattern2 = _action(/*@__PURE__*/ _let(3, ($scope) => {
	$go($scope, $scope.d[0]);
	$pending($scope, $scope.d[1]);
}), "a0", 0, 1);
const $go__script = _script("a1", ($scope) => {
	_on($scope.b, "click", $scope.e);
	_on($scope.c, "submit", $scope.e);
});
const $go = /*@__PURE__*/ _const(4, $go__script);
const $pending = /*@__PURE__*/ _const(5, ($scope) => _text($scope.a, $scope.f ? "pending" : "idle"));
