// template.marko
const $title = /*@__PURE__*/ _draft(3, ($scope) => _text($scope.c, $scope.d));
const $pattern3 = _action(/*@__PURE__*/ _let(6, ($scope) => $save($scope, $scope.g[0])), "a2", ($scope) => $scope.f);
const $pattern4 = _action(/*@__PURE__*/ _let(9, ($scope) => $refresh($scope, $scope.j[0])), "a3", ($scope) => $scope.i);
const $save__script = _script("a5", ($scope) => _on($scope.a, "click", $scope.h));
const $save = /*@__PURE__*/ _const(7, $save__script);
const $refresh__script = _script("a4", ($scope) => _on($scope.b, "click", $scope.k));
const $refresh = /*@__PURE__*/ _const(10, $refresh__script);
const $saveFn2 = ($scope) => async () => {
	$title($scope, "saving");
	await new Promise((resolve) => {
		globalThis.saved = resolve;
	});
	$title($scope, "edited");
};
function $refreshFn2() {
	return new Promise((resolve) => {
		globalThis.refreshed = resolve;
	});
}
_resumed.a0 = $saveFn2;
_resumed.a1 = $refreshFn2;
