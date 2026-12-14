// template.marko
const $if_content__n = /*@__PURE__*/ _fill_let("a2", 1, ($scope) => _attr($scope.a, "data-n", $scope.b));
const $if_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$if_content__n($scope, +$scope.b + 1);
}));
