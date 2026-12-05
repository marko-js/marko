// template.marko
const $pattern3 = _action(/*@__PURE__*/ _let(4, ($scope) => {
	$go($scope, $scope.e[0]);
	$goPending($scope, $scope.e[1]);
}), 0, 1, "a0");
const $go__script = _script("a3", ($scope) => _on($scope.a, "click", $scope.f));
const $go = /*@__PURE__*/ _const(5, $go__script);
const $goPending = /*@__PURE__*/ _const(6, ($scope) => _text($scope.b, $scope.g ? "going" : "idle"));
const $pattern4 = _action(/*@__PURE__*/ _let(7, ($scope) => {
	$save($scope, $scope.h[0]);
	$savePending($scope, $scope.h[1]);
}), 0, 1, "a1");
const $save__script = _script("a2", ($scope) => _on($scope.c, "submit", $scope.i));
const $save = /*@__PURE__*/ _const(8, $save__script);
const $savePending = /*@__PURE__*/ _const(9, ($scope) => _text($scope.d, $scope.j ? "saving" : "save"));
