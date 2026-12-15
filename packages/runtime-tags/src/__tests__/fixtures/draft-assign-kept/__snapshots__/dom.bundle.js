// template.marko
const $d = /*@__PURE__*/ _draft(4, ($scope) => _text($scope.a, $scope.e));
const $n = /*@__PURE__*/ _let(3, ($scope) => $d($scope, $scope.d % 2));
const $setup__script = _script("a0", ($scope) => {
	_on($scope.b, "click", function() {
		$d($scope, 9);
	});
	_on($scope.c, "click", function() {
		$n($scope, +$scope.d + 1);
	});
});
