// tags/child.marko
const $input_go__script = _script("b0", ($scope) => _on($scope.a, "click", $scope.e));
const $input_go = /*@__PURE__*/ _const(4, $input_go__script);
const $input_pending = ($scope, input_pending) => _text($scope.b, input_pending ? "going" : "idle");

// template.marko
const $pattern2 = _action(/*@__PURE__*/ _let(2, ($scope) => {
	$go($scope, $scope.c[0]);
	$pending($scope, $scope.c[1]);
}), "a1", ($scope) => $scope.b, 1);
const $go = /*@__PURE__*/ _const(3, ($scope) => $input_go($scope.a, $scope.d));
const $pending = /*@__PURE__*/ _const(4, ($scope) => $input_pending($scope.a, $scope.e));
function $goFn2() {
	return new Promise(() => {});
}
_resumed.a0 = $goFn2;
