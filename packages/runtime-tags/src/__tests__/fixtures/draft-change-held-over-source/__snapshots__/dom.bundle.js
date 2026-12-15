// template.marko
const $pattern2 = _action(/*@__PURE__*/ _let(9, ($scope) => $act($scope, $scope.j[0])), "a1", ($scope) => $scope.i);
const $actFn3 = /*@__PURE__*/ _const(8, ($scope) => $pattern2($scope, $scope.i));
const $d = /*@__PURE__*/ _draft(5, ($scope) => {
	_text($scope.a, $scope.f);
	$actFn3($scope, $actFn2($scope));
});
const $n = /*@__PURE__*/ _let(4, ($scope) => $d($scope, $scope.e));
const $seen = /*@__PURE__*/ _let(7, ($scope) => _text($scope.b, $scope.h));
const $setup__script = _script("a2", ($scope) => _on($scope.d, "click", function() {
	$n($scope, +$scope.e + 1);
}));
const $act__script = _script("a3", ($scope) => _on($scope.c, "click", $scope.k));
const $act = /*@__PURE__*/ _const(10, $act__script);
const $actFn2 = ($scope) => function() {
	$d($scope, 5);
	$d($scope, 6);
	$seen($scope, $scope.f);
	return new Promise((resolve) => globalThis.settle = resolve);
};
_resumed.a0 = $actFn2;
