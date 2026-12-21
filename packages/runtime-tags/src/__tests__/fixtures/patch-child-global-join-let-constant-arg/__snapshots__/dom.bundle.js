// tags/panel.marko
const $count__OR__value = /*@__PURE__*/ _or_setup("b3", 8, ($scope) => _text($scope.b, $scope.g + $scope.h));
const $count = /*@__PURE__*/ _fill("b2", /*@__PURE__*/ _let(6, $count__OR__value));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, 5);
}));
