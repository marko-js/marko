// template.marko
const $d = /*@__PURE__*/ _draft(3, ($scope) => _text($scope.a, $scope.d));
const $navigate__script = _script("a5", ($scope) => _on($scope.b, "click", $scope.g));
const $navigate = _action(/*@__PURE__*/ _let(6, $navigate__script), 6, ($scope) => $scope.f, 0, "a2");
const $stay__script = _script("a4", ($scope) => _on($scope.c, "click", $scope.i));
const $stay = _action(/*@__PURE__*/ _let(8, $stay__script), 8, ($scope) => $scope.h, 0, "a3");
const $navigateFn2 = ($scope) => function() {
	$d($scope, "navigating");
};
const $stayFn2 = ($scope) => function() {
	$d($scope, "staying");
};
_resumed.a0 = $navigateFn2;
_resumed.a1 = $stayFn2;
