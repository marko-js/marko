// tags/panel.marko
const $count__OR__value = /*@__PURE__*/ _or(7, ($scope) => _text($scope.b, $scope.f + $scope.g), "b2");
const $count = /*@__PURE__*/ _fill_let("b3", 5, $count__OR__value);
const $setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$count($scope, 5);
}));
