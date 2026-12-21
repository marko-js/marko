// template.marko
const $input_tone__OR__count = /*@__PURE__*/ _or_setup("a2", 8, ($scope) => _attr_class($scope.a, [
	"btn",
	$scope.f,
	$scope.h % 2 && "odd"
]));
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(7, ($scope) => {
	_attr_class($scope.b, $scope.h % 2 ? "odd" : "even");
	$input_tone__OR__count($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.h + 1);
}));
