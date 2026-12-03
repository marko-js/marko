// template.marko
const $count = /*@__PURE__*/ _let(6, ($scope) => {
	_text($scope.b, $scope.g);
	_text($scope.f, $scope.g);
});
const $go = _action(/*@__PURE__*/ _let(7, ($scope) => $go_pending($scope, $scope.h?.pending)), 7, 0, ($_) => $go_pending, "a0");
const $setup__script = _script("a1", ($scope) => {
	_on($scope.a, "click", function() {
		$count($scope, +$scope.g + 1);
		$scope.h();
	});
	_on($scope.d, "input", function() {
		$count($scope, +$scope.g + 1);
		$scope.h();
	});
	_on($scope.e, "click", function() {
		$count($scope, +$scope.g + 1);
	});
});
const $go_pending = /*@__PURE__*/ _const(8, ($scope) => _text($scope.c, $scope.i ? "pending" : "idle"));
