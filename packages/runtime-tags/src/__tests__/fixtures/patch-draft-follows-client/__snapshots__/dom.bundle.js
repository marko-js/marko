// template.marko
const $value = /*@__PURE__*/ _draft(4, ($scope) => _text($scope.c, $scope.e));
const $count = /*@__PURE__*/ _fill_let("a1", 3, ($scope) => $value($scope, $scope.d));
const $setup__script = _script("a0", ($scope) => {
	_on($scope.a, "click", function() {
		$count($scope, +$scope.d + 1);
	});
	_on($scope.b, "click", function() {
		$value($scope, 9);
	});
});
