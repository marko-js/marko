// template.marko
const $n = /*@__PURE__*/ _fill_let("a2", 7, ($scope) => {
	_text($scope.b, $scope.h);
	_text($scope.e, $scope.h);
});
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.h + 1);
}));
