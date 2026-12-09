// template.marko
const $count__OR__b = /*@__PURE__*/ _or(7, ($scope) => _text($scope.a, $scope.f + ":" + JSON.stringify($scope.g)), "a1");
const $count = /*@__PURE__*/ _fill_let("a2", 5, $count__OR__b);
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.f + 1);
}));
