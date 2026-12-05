// template.marko
const $count = /*@__PURE__*/ _let(6, ($scope) => {
	_text($scope.b, $scope.g);
	_text($scope.f, $scope.g);
});
const $pattern2 = _action(/*@__PURE__*/ _let(7, ($scope) => {
	$go($scope, $scope.h[0]);
	$pending($scope, $scope.h[1]);
}), 0, 1, "a0");
const $setup__script = _script("a1", ($scope) => {
	_on($scope.a, "click", function() {
		$count($scope, +$scope.g + 1);
		$scope.i();
	});
	_on($scope.d, "input", function() {
		$count($scope, +$scope.g + 1);
		$scope.i();
	});
	_on($scope.e, "click", function() {
		$count($scope, +$scope.g + 1);
	});
});
const $go = /*@__PURE__*/ _const(8);
const $pending = /*@__PURE__*/ _const(9, ($scope) => _text($scope.c, $scope.j ? "pending" : "idle"));
