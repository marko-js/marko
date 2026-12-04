// template.marko
const $d = /*@__PURE__*/ _draft(4, ($scope) => _text($scope.b, $scope.e));
const $n = /*@__PURE__*/ _let(3, ($scope) => $d($scope, $scope.d));
const $act__script = _script("a3", ($scope) => _on($scope.a, "click", $scope.h));
const $act = _action(/*@__PURE__*/ _let(7, $act__script), 7, ($scope) => $scope.g, 0, "a1");
const $setup__script = _script("a2", ($scope) => _on($scope.c, "click", function() {
	$n($scope, +$scope.d + 1);
}));
const $actFn2 = ($scope) => function() {
	$d($scope, 5);
};
_resumed.a0 = $actFn2;
