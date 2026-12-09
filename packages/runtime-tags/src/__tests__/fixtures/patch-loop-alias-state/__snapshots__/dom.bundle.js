// template.marko
const $for_content__count__OR__name__OR__item_id = /*@__PURE__*/ _or(5, ($scope) => _text($scope.a, $scope.d + "/" + $scope.e + "#" + $scope._.f), "a0", 2);
const $for_content__count = /*@__PURE__*/ _for_closure(0, $for_content__count__OR__name__OR__item_id, "a4", 6);
const $count = /*@__PURE__*/ _fill_let("a3", 5, $for_content__count);
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.f + 1);
}));
