// template.marko
const $d = /*@__PURE__*/ _draft(3, ($scope) => _text($scope.a, $scope.d));
const $pattern3 = _action(/*@__PURE__*/ _let(6, ($scope) => $navigate($scope, $scope.g[0])), ($scope) => $scope.f, 0, "a2");
const $pattern4 = _action(/*@__PURE__*/ _let(9, ($scope) => $stay($scope, $scope.j[0])), ($scope) => $scope.i, 0, "a3");
const $navigate__script = _script("a5", ($scope) => _on($scope.b, "click", $scope.h));
const $navigate = /*@__PURE__*/ _const(7, $navigate__script);
const $stay__script = _script("a4", ($scope) => _on($scope.c, "click", $scope.k));
const $stay = /*@__PURE__*/ _const(10, $stay__script);
const $navigateFn2 = ($scope) => function() {
	$d($scope, "navigating");
};
const $stayFn2 = ($scope) => function() {
	$d($scope, "staying");
};
_resumed.a0 = $navigateFn2;
_resumed.a1 = $stayFn2;
