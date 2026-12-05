// template.marko
const $all = /*@__PURE__*/ _const(5, ($scope) => _text($scope.b, $scope.f.pending ? "going" : "idle"));
const $go__OR__pending = ($scope) => $all($scope, {
	go: $scope.d,
	pending: $scope.e
});
const $pattern2 = _action(/*@__PURE__*/ _let(2, ($scope) => {
	$go($scope, $scope.c[0]);
	$pending($scope, $scope.c[1]);
	$go__OR__pending($scope);
}), 0, 1, "a0");
const $go = /*@__PURE__*/ _const(3);
const $pending = /*@__PURE__*/ _const(4);
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$scope.f.go();
}));
