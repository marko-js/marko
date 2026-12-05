// tags/child.marko
const $input_go__script = _script("b0", ($scope) => _on($scope.a, "click", $scope.e));
const $input_go = /*@__PURE__*/ _const(4, $input_go__script);
const $input_pending = ($scope, input_pending) => _text($scope.b, input_pending ? "going" : "idle");

// template.marko
const $pattern2 = _action(/*@__PURE__*/ _let(1, ($scope) => {
	$go($scope, $scope.b[0]);
	$pending($scope, $scope.b[1]);
}), 0, 1, "a0");
const $go = /*@__PURE__*/ _const(2, ($scope) => $input_go($scope.a, $scope.c));
const $pending = /*@__PURE__*/ _const(3, ($scope) => $input_pending($scope.a, $scope.d));
