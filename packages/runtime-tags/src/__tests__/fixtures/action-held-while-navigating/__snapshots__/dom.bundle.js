// template.marko
const $go__script = _script("a3", ($scope) => _on($scope.a, "click", $scope.e));
const $go = _action(/*@__PURE__*/ _let(4, ($scope) => {
	$go_pending($scope, $scope.e?.pending);
	$go__script($scope);
}), 4, 0, ($_) => $go_pending, "a0");
const $go_pending = /*@__PURE__*/ _const(5, ($scope) => _text($scope.b, $scope.f ? "going" : "idle"));
const $save__script = _script("a2", ($scope) => _on($scope.c, "submit", $scope.g));
const $save = _action(/*@__PURE__*/ _let(6, ($scope) => {
	$save_pending($scope, $scope.g?.pending);
	$save__script($scope);
}), 6, 0, ($_) => $save_pending, "a1");
const $save_pending = /*@__PURE__*/ _const(7, ($scope) => _text($scope.d, $scope.h ? "saving" : "save"));
