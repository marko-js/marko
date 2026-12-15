// template.marko
const $all = /*@__PURE__*/ _const(6, ($scope) => _text($scope.b, $scope.g.pending ? "going" : "idle"));
const $go__OR__pending = ($scope) => $all($scope, {
	go: $scope.e,
	pending: $scope.f
});
const $pattern2 = _action(/*@__PURE__*/ _let(3, ($scope) => {
	$go($scope, $scope.d[0]);
	$pending($scope, $scope.d[1]);
	$go__OR__pending($scope);
}), "a1", ($scope) => $scope.c, 1);
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$scope.g.go();
}));
const $go = /*@__PURE__*/ _const(4);
const $pending = /*@__PURE__*/ _const(5);
function $goFn2() {
	return new Promise(() => {});
}
_resumed.a0 = $goFn2;
