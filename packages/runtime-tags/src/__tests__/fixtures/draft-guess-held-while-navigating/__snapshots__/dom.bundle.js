// template.marko
const $act__script = _script("a3", ($scope) => _on($scope.a, "click", $scope.j));
const $act = _action(/*@__PURE__*/ _let(9, $act__script), 9, ($scope) => $scope.i, 0, "a1");
const $actFn3 = /*@__PURE__*/ _const(8, ($scope) => $act($scope, $scope.i));
const $d = /*@__PURE__*/ _draft(5, ($scope) => {
	_text($scope.b, $scope.f);
	$actFn3($scope, $actFn2($scope));
});
const $n = /*@__PURE__*/ _let(4, ($scope) => $d($scope, $scope.e));
const $seen = /*@__PURE__*/ _let(7, ($scope) => _text($scope.c, $scope.h));
const $setup__script = _script("a2", ($scope) => _on($scope.d, "click", function() {
	$n($scope, +$scope.e + 1);
}));
const $actFn2 = ($scope) => function() {
	$d($scope, 5);
	$d($scope, 6);
	$seen($scope, $scope.f);
};
_resumed.a0 = $actFn2;
