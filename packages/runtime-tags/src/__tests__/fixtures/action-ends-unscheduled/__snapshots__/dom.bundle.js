// template.marko
const $pattern2 = _action(/*@__PURE__*/ _let(3, ($scope) => {
	$save($scope, $scope.d[0]);
	$pending($scope, $scope.d[1]);
}), "a1", ($scope) => $scope.c, 1);
const $setup__script = _script("a2", ($scope) => _on($scope.b, "input", function() {
	$scope.e();
}));
const $save = /*@__PURE__*/ _const(4);
const $pending = /*@__PURE__*/ _const(5, ($scope) => _text($scope.a, $scope.f ? "pending" : "idle"));
function $saveFn2() {
	return new Promise((resolve) => {
		(globalThis.settles ||= []).push(resolve);
	});
}
_resumed.a0 = $saveFn2;
