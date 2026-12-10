// template.marko
const $for_content__input_title__OR__count = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._.f + " " + $scope.M + " #" + $scope._.g), "a0");
const $for_content__count = /*@__PURE__*/ _for_closure(0, $for_content__input_title__OR__count, "a5", 8);
const $count = /*@__PURE__*/ _fill_let("a4", 6, $for_content__count);
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.g + 1);
}));
