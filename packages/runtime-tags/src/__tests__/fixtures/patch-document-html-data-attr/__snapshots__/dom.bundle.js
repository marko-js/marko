// template.marko
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(7, ($scope) => {
	_attr($scope.a, "data-n", $scope.h);
	_text($scope.c, $scope.h);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.h + 1);
}));
