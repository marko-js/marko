// template.marko
const $input_content__OR__count = /*@__PURE__*/ _or(7, ($scope) => _text($scope.b, $scope.f + ":" + $scope.g), "a1");
const $count = /*@__PURE__*/ _fill_let("a2", 6, $input_content__OR__count);
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$count($scope, +$scope.g + 1);
}));
