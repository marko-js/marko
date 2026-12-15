// template.marko
const $pattern2 = _action(/*@__PURE__*/ _let(4, ($scope) => {
	$go($scope, $scope.e[0]);
	$pending($scope, $scope.e[1]);
}), "a1", ($scope) => $scope.d, 1);
const $goFn3 = /*@__PURE__*/ _const(3, ($scope) => $pattern2($scope, $scope.d));
const $calls = /*@__PURE__*/ _let(2, ($scope) => {
	_text($scope.b, $scope.c);
	$goFn3($scope, $goFn2($scope));
});
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	console.log($scope.g);
	if (!$scope.g) $scope.f();
}));
const $go = /*@__PURE__*/ _const(5);
const $pending = /*@__PURE__*/ _const(6);
const $goFn2 = ($scope) => function() {
	$calls($scope, +$scope.c + 1);
	return new Promise(() => {});
};
_resumed.a0 = $goFn2;
